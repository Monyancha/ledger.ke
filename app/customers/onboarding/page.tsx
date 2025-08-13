"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Button, TextInput, Select, Paper, Stepper, Group, Textarea, FileInput, Checkbox } from "@mantine/core";
import { 
  IconUsers,
  IconBuilding,
  IconCreditCard,
  IconCheck,
  IconArrowLeft,
  IconArrowRight,
  IconUpload
} from "@tabler/icons-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CustomerOnboarding() {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [formData, setFormData] = useState({
    // Basic Information
    customerType: "Individual",
    firstName: "",
    lastName: "",
    companyName: "",
    email: "",
    phone: "",
    website: "",
    
    // Address Information
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "Kenya",
    
    // Financial Information
    creditLimit: 0,
    paymentTerms: "Net 30",
    taxId: "",
    currency: "KES",
    
    // Additional Information
    industry: "",
    referralSource: "",
    notes: "",
    preferredContactMethod: "Email",
    
    // Documents
    businessRegistration: null,
    taxCertificate: null,
    bankStatement: null,
    
    // Agreements
    termsAccepted: false,
    marketingConsent: false
  });

  const nextStep = () => setActive((current) => (current < 4 ? current + 1 : current));
  const prevStep = () => setActive((current) => (current > 0 ? current - 1 : current));

  const handleSubmit = () => {
    // Submit form logic
    console.log("Customer onboarding data:", formData);
    router.push("/customers");
  };

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="subtle"
            leftSection={<IconArrowLeft size={16} />}
            onClick={() => router.back()}
            color="gray"
          >
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Customer Onboarding</h1>
            <p className="text-gray-600 mt-1">Complete customer registration process</p>
          </div>
        </div>

        {/* Stepper */}
        <Paper shadow="sm" p="lg" radius="lg" className="border border-gray-100">
          <Stepper active={active} color="#a33da1" size="sm">
            <Stepper.Step 
              label="Basic Information" 
              description="Personal/Company details"
              icon={<IconUsers size={18} />}
            />
            <Stepper.Step 
              label="Address & Contact" 
              description="Location information"
              icon={<IconBuilding size={18} />}
            />
            <Stepper.Step 
              label="Financial Details" 
              description="Payment & credit terms"
              icon={<IconCreditCard size={18} />}
            />
            <Stepper.Step 
              label="Documents" 
              description="Upload required documents"
              icon={<IconUpload size={18} />}
            />
            <Stepper.Step 
              label="Review & Complete" 
              description="Confirm all details"
              icon={<IconCheck size={18} />}
            />
          </Stepper>
        </Paper>

        {/* Form Content */}
        <Paper shadow="sm" p="xl" radius="lg" className="border border-gray-100">
          {/* Step 1: Basic Information */}
          {active === 0 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
              
              <Select
                label="Customer Type"
                placeholder="Select customer type"
                data={[
                  { value: "Individual", label: "Individual" },
                  { value: "Business", label: "Business" },
                ]}
                value={formData.customerType}
                onChange={(value) => updateFormData("customerType", value)}
                required
                variant="filled"
                radius="md"
              />

              {formData.customerType === "Individual" ? (
                <div className="grid grid-cols-2 gap-4">
                  <TextInput
                    label="First Name"
                    placeholder="Enter first name"
                    value={formData.firstName}
                    onChange={(e) => updateFormData("firstName", e.target.value)}
                    required
                    variant="filled"
                    radius="md"
                  />
                  <TextInput
                    label="Last Name"
                    placeholder="Enter last name"
                    value={formData.lastName}
                    onChange={(e) => updateFormData("lastName", e.target.value)}
                    required
                    variant="filled"
                    radius="md"
                  />
                </div>
              ) : (
                <TextInput
                  label="Company Name"
                  placeholder="Enter company name"
                  value={formData.companyName}
                  onChange={(e) => updateFormData("companyName", e.target.value)}
                  required
                  variant="filled"
                  radius="md"
                />
              )}

              <div className="grid grid-cols-2 gap-4">
                <TextInput
                  label="Email Address"
                  placeholder="customer@example.com"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                  required
                  variant="filled"
                  radius="md"
                />
                <TextInput
                  label="Phone Number"
                  placeholder="+254 7XX XXXXXX"
                  value={formData.phone}
                  onChange={(e) => updateFormData("phone", e.target.value)}
                  required
                  variant="filled"
                  radius="md"
                />
              </div>

              {formData.customerType === "Business" && (
                <TextInput
                  label="Website (Optional)"
                  placeholder="https://example.com"
                  value={formData.website}
                  onChange={(e) => updateFormData("website", e.target.value)}
                  variant="filled"
                  radius="md"
                />
              )}
            </div>
          )}

          {/* Step 2: Address & Contact */}
          {active === 1 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Address & Contact Information</h3>
              
              <TextInput
                label="Address Line 1"
                placeholder="Street address"
                value={formData.addressLine1}
                onChange={(e) => updateFormData("addressLine1", e.target.value)}
                required
                variant="filled"
                radius="md"
              />

              <TextInput
                label="Address Line 2 (Optional)"
                placeholder="Apartment, suite, etc."
                value={formData.addressLine2}
                onChange={(e) => updateFormData("addressLine2", e.target.value)}
                variant="filled"
                radius="md"
              />

              <div className="grid grid-cols-2 gap-4">
                <TextInput
                  label="City"
                  placeholder="Enter city"
                  value={formData.city}
                  onChange={(e) => updateFormData("city", e.target.value)}
                  required
                  variant="filled"
                  radius="md"
                />
                <TextInput
                  label="State/County"
                  placeholder="Enter state or county"
                  value={formData.state}
                  onChange={(e) => updateFormData("state", e.target.value)}
                  required
                  variant="filled"
                  radius="md"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <TextInput
                  label="Postal Code"
                  placeholder="00100"
                  value={formData.postalCode}
                  onChange={(e) => updateFormData("postalCode", e.target.value)}
                  required
                  variant="filled"
                  radius="md"
                />
                <Select
                  label="Country"
                  placeholder="Select country"
                  data={[
                    { value: "Kenya", label: "Kenya" },
                    { value: "Uganda", label: "Uganda" },
                    { value: "Tanzania", label: "Tanzania" },
                    { value: "Rwanda", label: "Rwanda" },
                    { value: "Other", label: "Other" },
                  ]}
                  value={formData.country}
                  onChange={(value) => updateFormData("country", value)}
                  required
                  variant="filled"
                  radius="md"
                />
              </div>

              <Select
                label="Preferred Contact Method"
                placeholder="Select contact method"
                data={[
                  { value: "Email", label: "Email" },
                  { value: "Phone", label: "Phone" },
                  { value: "SMS", label: "SMS" },
                  { value: "WhatsApp", label: "WhatsApp" },
                ]}
                value={formData.preferredContactMethod}
                onChange={(value) => updateFormData("preferredContactMethod", value)}
                variant="filled"
                radius="md"
              />
            </div>
          )}

          {/* Step 3: Financial Details */}
          {active === 2 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Details</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <TextInput
                  label="Credit Limit"
                  placeholder="0.00"
                  type="number"
                  value={formData.creditLimit}
                  onChange={(e) => updateFormData("creditLimit", Number(e.target.value))}
                  variant="filled"
                  radius="md"
                />
                <Select
                  label="Payment Terms"
                  placeholder="Select payment terms"
                  data={[
                    { value: "Cash", label: "Cash on Delivery" },
                    { value: "Net 7", label: "Net 7 Days" },
                    { value: "Net 15", label: "Net 15 Days" },
                    { value: "Net 30", label: "Net 30 Days" },
                    { value: "Net 45", label: "Net 45 Days" },
                    { value: "Net 60", label: "Net 60 Days" },
                  ]}
                  value={formData.paymentTerms}
                  onChange={(value) => updateFormData("paymentTerms", value)}
                  variant="filled"
                  radius="md"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <TextInput
                  label="Tax ID/PIN (Optional)"
                  placeholder="P051234567A"
                  value={formData.taxId}
                  onChange={(e) => updateFormData("taxId", e.target.value)}
                  variant="filled"
                  radius="md"
                />
                <Select
                  label="Preferred Currency"
                  placeholder="Select currency"
                  data={[
                    { value: "KES", label: "Kenyan Shilling (KES)" },
                    { value: "USD", label: "US Dollar (USD)" },
                    { value: "EUR", label: "Euro (EUR)" },
                    { value: "GBP", label: "British Pound (GBP)" },
                  ]}
                  value={formData.currency}
                  onChange={(value) => updateFormData("currency", value)}
                  variant="filled"
                  radius="md"
                />
              </div>

              <Select
                label="Industry (Optional)"
                placeholder="Select industry"
                data={[
                  { value: "Technology", label: "Technology" },
                  { value: "Healthcare", label: "Healthcare" },
                  { value: "Education", label: "Education" },
                  { value: "Finance", label: "Finance" },
                  { value: "Manufacturing", label: "Manufacturing" },
                  { value: "Retail", label: "Retail" },
                  { value: "Agriculture", label: "Agriculture" },
                  { value: "Construction", label: "Construction" },
                  { value: "Transportation", label: "Transportation" },
                  { value: "Other", label: "Other" },
                ]}
                value={formData.industry}
                onChange={(value) => updateFormData("industry", value)}
                variant="filled"
                radius="md"
              />

              <Select
                label="How did you hear about us?"
                placeholder="Select referral source"
                data={[
                  { value: "Google Search", label: "Google Search" },
                  { value: "Social Media", label: "Social Media" },
                  { value: "Referral", label: "Referral from friend/colleague" },
                  { value: "Advertisement", label: "Advertisement" },
                  { value: "Trade Show", label: "Trade Show/Event" },
                  { value: "Website", label: "Company Website" },
                  { value: "Other", label: "Other" },
                ]}
                value={formData.referralSource}
                onChange={(value) => updateFormData("referralSource", value)}
                variant="filled"
                radius="md"
              />

              <Textarea
                label="Additional Notes (Optional)"
                placeholder="Any additional information or special requirements..."
                value={formData.notes}
                onChange={(e) => updateFormData("notes", e.target.value)}
                variant="filled"
                radius="md"
                autosize
                minRows={3}
              />
            </div>
          )}

          {/* Step 4: Documents */}
          {active === 3 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Document Upload</h3>
              <p className="text-gray-600 mb-6">Please upload the required documents to complete your registration.</p>
              
              {formData.customerType === "Business" && (
                <>
                  <FileInput
                    label="Business Registration Certificate"
                    placeholder="Upload business registration"
                    accept="image/*,application/pdf"
                    value={formData.businessRegistration}
                    onChange={(file) => updateFormData("businessRegistration", file)}
                    variant="filled"
                    radius="md"
                    leftSection={<IconUpload size={16} />}
                  />

                  <FileInput
                    label="Tax Certificate (Optional)"
                    placeholder="Upload tax certificate"
                    accept="image/*,application/pdf"
                    value={formData.taxCertificate}
                    onChange={(file) => updateFormData("taxCertificate", file)}
                    variant="filled"
                    radius="md"
                    leftSection={<IconUpload size={16} />}
                  />
                </>
              )}

              <FileInput
                label="Bank Statement (Optional)"
                placeholder="Upload recent bank statement"
                accept="image/*,application/pdf"
                value={formData.bankStatement}
                onChange={(file) => updateFormData("bankStatement", file)}
                variant="filled"
                radius="md"
                leftSection={<IconUpload size={16} />}
              />

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Document Requirements:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Documents should be clear and readable</li>
                  <li>• Accepted formats: PDF, JPG, PNG</li>
                  <li>• Maximum file size: 5MB per document</li>
                  <li>• Documents will be reviewed within 1-2 business days</li>
                </ul>
              </div>
            </div>
          )}

          {/* Step 5: Review & Complete */}
          {active === 4 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Review & Complete</h3>
              
              {/* Review Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Paper p="md" className="bg-gray-50">
                  <h4 className="font-medium text-gray-900 mb-3">Basic Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><strong>Type:</strong> {formData.customerType}</p>
                    <p><strong>Name:</strong> {formData.customerType === "Individual" 
                      ? `${formData.firstName} ${formData.lastName}` 
                      : formData.companyName}</p>
                    <p><strong>Email:</strong> {formData.email}</p>
                    <p><strong>Phone:</strong> {formData.phone}</p>
                  </div>
                </Paper>

                <Paper p="md" className="bg-gray-50">
                  <h4 className="font-medium text-gray-900 mb-3">Address</h4>
                  <div className="space-y-2 text-sm">
                    <p>{formData.addressLine1}</p>
                    {formData.addressLine2 && <p>{formData.addressLine2}</p>}
                    <p>{formData.city}, {formData.state} {formData.postalCode}</p>
                    <p>{formData.country}</p>
                  </div>
                </Paper>

                <Paper p="md" className="bg-gray-50">
                  <h4 className="font-medium text-gray-900 mb-3">Financial Details</h4>
                  <div className="space-y-2 text-sm">
                    <p><strong>Credit Limit:</strong> {formData.currency} {formData.creditLimit?.toLocaleString()}</p>
                    <p><strong>Payment Terms:</strong> {formData.paymentTerms}</p>
                    <p><strong>Currency:</strong> {formData.currency}</p>
                    {formData.taxId && <p><strong>Tax ID:</strong> {formData.taxId}</p>}
                  </div>
                </Paper>

                <Paper p="md" className="bg-gray-50">
                  <h4 className="font-medium text-gray-900 mb-3">Additional Information</h4>
                  <div className="space-y-2 text-sm">
                    {formData.industry && <p><strong>Industry:</strong> {formData.industry}</p>}
                    {formData.referralSource && <p><strong>Referral:</strong> {formData.referralSource}</p>}
                    <p><strong>Contact Method:</strong> {formData.preferredContactMethod}</p>
                  </div>
                </Paper>
              </div>

              {/* Terms and Agreements */}
              <div className="space-y-4 border-t pt-6">
                <Checkbox
                  label="I agree to the Terms and Conditions and Privacy Policy"
                  checked={formData.termsAccepted}
                  onChange={(event) => updateFormData("termsAccepted", event.currentTarget.checked)}
                  required
                />
                <Checkbox
                  label="I consent to receiving marketing communications (optional)"
                  checked={formData.marketingConsent}
                  onChange={(event) => updateFormData("marketingConsent", event.currentTarget.checked)}
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <Group justify="space-between" mt="xl">
            <Button 
              variant="outline" 
              onClick={prevStep} 
              disabled={active === 0}
              leftSection={<IconArrowLeft size={16} />}
              color="#a33da1"
            >
              Previous
            </Button>
            
            {active < 4 ? (
              <Button 
                onClick={nextStep}
                rightSection={<IconArrowRight size={16} />}
                color="#a33da1"
              >
                Next Step
              </Button>
            ) : (
              <Button 
                onClick={handleSubmit}
                disabled={!formData.termsAccepted}
                color="#10b981"
                leftSection={<IconCheck size={16} />}
              >
                Complete Registration
              </Button>
            )}
          </Group>
        </Paper>
      </div>
    </DashboardLayout>
  );
}
