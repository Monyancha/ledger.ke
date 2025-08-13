import {
    Alert,
    Button,
    Modal,
    Textarea,
    Text,
    Group,
    Badge,
  } from "@mantine/core";
  import { useSession } from "next-auth/react";
  import {
    IconAlertCircle,
    IconCircleCheck,
    IconCircleX,
    IconUsers,
  } from "@tabler/icons-react";
  import { useState, useEffect } from "react";
  import { showNotification } from "@mantine/notifications";
  import store from "@/store/store";
  import { getLoanList } from "@/store/loan/loanSlice";
  import { useSelector } from "react-redux";
  import { formatNumber } from "@/lib/shared/data-formatters";

  
  export default function BulkApprovalModal({ total, bankTotal, mpesaTotal, disbursable }) {
    const { data: session } = useSession();
    const [opened, setOpened] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [comment, setComment] = useState("");

    // get role from session
    const userRole = session?.user?.role;

    const items = useSelector((state) => state.loan.getLoanList);
    const loans = items?.message?.loans || [];
    
    // Calculate total for display purposes
    const totalAmount = loans.reduce((sum, loan) => sum + loan.loan_amount, 0);
  
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    const accessToken = session?.user?.session_id;

    try {
      const formData = new FormData();
      formData.append('url', 'partner_lending.services.reports.loan.loan_approval');
      formData.append('sid', accessToken);
      formData.append('loan_id', 'bulky');
      formData.append('action', 'Approve');
      formData.append('next_state', 'Approved');
      formData.append('comment', comment || 'Bulk approval for director review');

      const response = await fetch("/api/proxy", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Failed to process bulk approval: ${response.statusText}`);
      }

      showNotification({
        title: "Success",
        message: "All eligible loans submitted for director approval successfully",
        color: "green",
      });
  
        // Refresh the loan list
        const params = { 
          accessToken: session.user.session_id, 
          page: 1 
        };
        store.dispatch(getLoanList(params));
  
        setOpened(false);
        setComment("");
      } catch (error) {
        showNotification({
          title: "Error",
          message: error.message || "Failed to process bulk approval",
          color: "red",
        });
      } finally {
        setIsSubmitting(false);
      }
    };

    return (
      <>
        <Modal
          opened={opened}
          title={`Bulk Loan Approval - ${userRole} Review`}
          onClose={() => setOpened(false)}
          padding="md"
        //   size="xl"
          centered
          overlayProps={{ backgroundOpacity: 0.1, blur: 2 }}
        >
          <Alert
            title="Bulk Approval"
            icon={<IconAlertCircle size={24} />}
            color="orange"
            radius="md"
            
            mb="md"
          >
            This action will Approve ALL loans in the system under Pending {userRole} Approval status.
            {/* this action cant be reversed */}
            <Text size="sm" color="red" mt="sm">
              Note: This action cannot be reversed.
            </Text>
          </Alert>

          <Alert  icon={<IconCircleCheck size={24} />} title="Approval Summary" color="green" radius="md" mb="md">
              <Text size="sm">
                Total Loans: <strong>{total}</strong> Loan{total > 1 ? 's' : ''}
              </Text>
              <Text mt="sm" size="sm">
                M-Pesa Amount: <strong>KES {formatNumber(mpesaTotal)}</strong>
              </Text>
              <Text mt="sm" size="sm">
                Bank Amount: <strong>KES {formatNumber(bankTotal)}</strong>
              </Text>
              <Text mt="sm" size="sm">
                Total Amount: <strong>KES {formatNumber(disbursable)}</strong>
              </Text>
          </Alert>

          
  
          <section className="flex justify-between items-center mt-5 p-3 rounded-lg">
            <Button
              leftSection={<IconCircleX size={18} />}
              color="#e4522e"
              size="sm"
              radius="md"
              variant="outline"
              onClick={() => setOpened(false)}
              disabled={isSubmitting}
            >
              Back
            </Button>
  
            <Button
              leftSection={<IconCircleCheck size={18} />}
              color="#a33da1"
              size="sm"
              radius="md"
              onClick={handleSubmit}
              loading={isSubmitting}
            >
              Bulk Approve
            </Button>
          </section>
        </Modal>

        <Button 
          onClick={() => setOpened(true)} 
          leftSection={<IconUsers size={18} />} 
          size="xs" 
          radius="md" 
          variant="filled" 
          color="#a33da1"
        >
          Bulk Approve
        </Button>
      </>
    );
  }
