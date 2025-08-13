import {
    ActionIcon,
    Alert,
    Button,
    FileInput,
    Modal,
    Textarea,
  } from "@mantine/core";
  import { useSession } from "next-auth/react";
  import {
    IconAlertCircle,
    IconAlertTriangle,
    IconCircleCheck,
    IconCircleX,
    IconDownload,
    IconFile,
    IconFileSpreadsheet,
    IconTrash,
    IconUpload,
  } from "@tabler/icons-react";
  import { useState } from "react";
  import { showNotification } from "@mantine/notifications";
  import store from "@/store/store";
  import { getLoanList } from "@/store/loan/loanSlice";
import Link from "next/link";

  
  export default function MpesaBulkModal() {
    const { data: session } = useSession();
    const [opened, setOpened] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [file, setFile] = useState(null);

    const handleSubmit = async (e) => {
      e.preventDefault();

      if (!file) {
        showNotification({
          title: "Error",
          message: "File is required!",
          color: "red",
        });
        return;
      }

      // Validate file type
      const allowedTypes = [
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'text/csv'
      ];
      
      if (!allowedTypes.includes(file.type)) {
        showNotification({
          title: "Error",
          message: "Please upload a valid Excel (.xlsx, .xls) or CSV file",
          color: "red",
        });
        return;
      }

      // Check file size (limit to 10MB)
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size > maxSize) {
        showNotification({
          title: "Error",
          message: "File size must be less than 10MB",
          color: "red",
        });
        return;
      }

      setIsSubmitting(true);
      const accessToken = session?.user?.session_id;
  
      try {
        // Prepare FormData for file upload
        const formData = new FormData();
        formData.append("url", "partner_lending.services.payment.bulky_b2c_payments.upload_bulky_b2c");
        formData.append("sid", accessToken);
        formData.append("file", file);
  
        // Use the proxy POST method with FormData
        const response = await fetch("/api/proxy", {
          method: "POST",
          body: formData, // Don't set Content-Type header, let browser set it
        });
  
        if (!response.ok) {
          const errorData = await response.text();
          let errorMessage = `Failed to upload file: ${response.statusText}`;
          
          try {
            const parsedError = JSON.parse(errorData);
            errorMessage = parsedError.message || parsedError.error || errorMessage;
          } catch (e) {
            // If parsing fails, use the default error message
          }
          
          throw new Error(errorMessage);
        }
  
        const result = await response.json();
  
        showNotification({
          title: "Success",
          message: "File upload done successfully. Please wait for processing.",
          color: "green",
        });
  
        // Refresh the loan list
        const params = { 
          accessToken: session.user.session_id, 
          page: 1 
        };
        store.dispatch(getLoanList(params));
  
        setOpened(false);
        setFile(null); // Reset file
      } catch (error) {
        showNotification({
          title: "Error",
          message: error.message || "Failed to upload file",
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
          title={`Upload Bulk Excel File`}
          onClose={() => {
            setOpened(false);
            setFile(null); // Clear file when modal is closed
          }}
          padding="md"
          size="md"
          centered
          overlayProps={{ backgroundOpacity: 0.1, blur: 2 }}
        >
          <Alert
            title="Instructions"
            icon={<IconAlertCircle size={24} />}
            color="yellow"
            radius="md"
            
            mb="md"
          >
            Please download the excel template and upload the formated bulk Excel file for M-Pesa Bulk B2C processing.
          </Alert>

          {/* add mantine file upload */}
          <FileInput
            placeholder="Upload Bulk Excel File"
            label="Bulk Excel File"
            accept=".xlsx,.xls,.csv"
            onChange={setFile}
            radius="md"
            leftSection={<IconFileSpreadsheet size={18} />}
            value={file}
          />

          <section className="flex justify-between items-center mt-5 p-3 rounded-lg">
            <Link href="/templates/mpesa-bulk-template.xlsx" download>
            <Button
              leftSection={<IconDownload size={18} />}
              color="#a33da1"
              size="sm"
              radius="md"
              variant="outline"
              onClick={() => setOpened(false)}
              disabled={isSubmitting}
            >
              Template
            </Button>
            </Link>
  
            <Button
              leftSection={<IconUpload size={18} />}
              color="#a33da1"
              size="sm"
              radius="md"
              onClick={handleSubmit}
              loading={isSubmitting}
            >
              Submit File
            </Button>
          </section>
        </Modal>


        <Button onClick={() => setOpened(true)} leftSection={<IconUpload size={18} />} size="xs" radius="md" variant="filled" color="#a33da1">Bulk Upload</Button>

      </>
    );
  }
  