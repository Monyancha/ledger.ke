"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import { Button, TextInput, Select, Paper, Stepper, Group, Textarea, FileInput, Checkbox } from "@mantine/core";
import { 
  IconBuilding,
  IconMapPin,
  IconCreditCard,
  IconCheck,
  IconArrowLeft,
  IconArrowRight,
  IconUpload,
  IconUsers
} from "@tabler/icons-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SupplierOnboarding() {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [formData, setFormData] = useState({
    // Basic Information
    supplierType: "Business",
    companyName: "",
    contactPersonName: "",
    contactPersonTitle: "",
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
    vatNumber: "",
    currency: "KES",
    
    // Banking Information
    bankName: "",
    accountName: "",
    accountNumber: "",
    swiftCode: "",
    branchCode: "",
    
    // Business Information
    category: "",
    yearsInBusiness: "",
    businessLicense: "",
    certifications: "",
    
    // Additional Information
    servicesOffered: "",
    preferredContactMethod: "Email",
    notes: "",
    
    // Documents
    businessRegistration: null,
    taxCertificate: null,
    bankStatement: null,
    businessLicenseDoc: null,
    
    // Agreements
    termsAccepted: false,
    supplierCode: false
  });

  const nextStep = () => setActive((current) => (current < 5 ? current + 1 : current));
  const prevStep = () => setActive((current) => (current > 0 ? current - 1 : current));

  const handleSubmit = () => {
    // Submit form logic
    console.log("Supplier onboarding data:", formData);
    router.push("/suppliers");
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
            <h1 className="text-2xl font-bold text-gray-900">Supplier Onboarding</h1>
            <p className="text-gray-600 mt-1">Complete supplier registration process</p>
          </div>
        </div>

        {/* Stepper */}
        <Paper shadow="sm" p="lg" radius="lg" className="border border-gray-100">
          <Stepper active={active} color="#a33da1" size="sm">
            <Stepper.Step 
              label="Basic Information" 
              description="Company & contact details"
              icon={<IconBuilding size={18} />}
            />
            <Stepper.Step 
              label="Address & Location" 
              description="Business address"
              icon={<IconMapPin size={18} />}
            />
            <Stepper.Step 
              label="Financial Details" 
              description="Payment & credit terms"
              icon={<IconCreditCard size={18} />}
            />
            <Stepper.Step 
              label="Banking & Business" 
              description="Banking & business info"
              icon={<IconUsers size={18} />}
            />
            <Stepper.Step 
              label="Documents" 
              description="Upload documents"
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
                label="Supplier Type"
                placeholder="Select supplier type"
                data={[
                  { value: "Business", label: "Business/Company" },
                  { value: "Individual", label: "Individual/Freelancer" },
                ]}
                value={formData.supplierType}
                onChange={(value) => updateFormData("supplierType", value)}
                required
                variant="filled"
                radius="md"
              />

              <TextInput
                label="Company/Business Name"
                placeholder="Enter company name"
                value={formData.companyName}
                onChange={(e) => updateFormData("companyName", e.target.value)}
                required
                variant="filled"
                radius="md"
              />

              <div className="grid grid-cols-2 gap-4">
                <TextInput
                  label="Contact Person Name"
                  placeholder="Enter contact person name"
                  value={formData.contactPersonName}
                  onChange={(e) => updateFormData("contactPersonName", e.target.value)}
                  required
                  variant="filled"
                  radius="md"
                />
                <TextInput
                  label="Title/Position"
                  placeholder="e.g., General Manager"
                  value={formData.contactPersonTitle}
                  onChange={(e) => updateFormData("contactPersonTitle", e.target.value)}
                  variant="filled"
                  radius="md"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <TextInput
                  label="Email Address"
                  placeholder="supplier@example.com"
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

              <TextInput
                label="Website (Optional)"
                placeholder="https://example.com"
                value={formData.website}
                onChange={(e) => updateFormData("website", e.target.value)}
                variant="filled"
                radius="md"
              />
            </div>
          )}

          {/* Step 2: Address & Location */}
          {active === 1 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Address & Location Information</h3>
              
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
                placeholder="Building, floor, suite, etc."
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
                    { value: "COD", label: "Cash on Delivery" },
                    { value: "Net 7", label: "Net 7 Days" },
                    { value: "Net 15", label: "Net 15 Days" },
                    { value: "Net 30", label: "Net 30 Days" },
                    { value: "Net 45", label: "Net 45 Days" },
                    { value: "Net 60", label: "Net 60 Days" },
                    { value: "Prepaid", label: "Prepaid" },
                  ]}
                  value={formData.paymentTerms}
                  onChange={(value) => updateFormData("paymentTerms", value)}
                  variant="filled"
                  radius="md"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <TextInput
                  label="Tax ID/PIN"
                  placeholder="P051234567A"
                  value={formData.taxId}
                  onChange={(e) => updateFormData("taxId", e.target.value)}
                  required
                  variant="filled"
                  radius="md"
                />
                <TextInput
                  label="VAT Number (if applicable)"
                  placeholder="VAT123456789"
                  value={formData.vatNumber}
                  onChange={(e) => updateFormData("vatNumber", e.target.value)}
                  variant="filled"
                  radius="md"
                />
              </div>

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
          )}

          {/* Step 4: Banking & Business */}
          {active === 3 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Banking & Business Information</h3>
              
              {/* Banking Details */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Banking Details</h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <TextInput
                    label="Bank Name"
                    placeholder="Enter bank name"
                    value={formData.bankName}
                    onChange={(e) => updateFormData("bankName", e.target.value)}
                    required
                    variant="filled"
                    radius="md"
                  />
                  <TextInput
                    label="Account Name"
                    placeholder="Account holder name"
                    value={formData.accountName}
                    onChange={(e) => updateFormData("accountName", e.target.value)}
                    required
                    variant="filled"
                    radius="md"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <TextInput
                    label="Account Number"
                    placeholder="Account number"
                    value={formData.accountNumber}
                    onChange={(e) => updateFormData("accountNumber", e.target.value)}
                    required
                    variant="filled"
                    radius="md"
                  />
                  <TextInput
                    label="SWIFT Code (if international)"
                    placeholder="SWIFT code"
                    value={formData.swiftCode}
                    onChange={(e) => updateFormData("swiftCode", e.target.value)}
                    variant="filled"
                    radius="md"
                  />
                  <TextInput
                    label="Branch Code"
                    placeholder="Branch code"
                    value={formData.branchCode}
                    onChange={(e) => updateFormData("branchCode", e.target.value)}
                    variant="filled"
                    radius="md"
                  />
                </div>
              </div>

              {/* Business Details */}
              <div className="space-y-4 border-t pt-6">
                <h4 className="font-medium text-gray-900">Business Details</h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <Select
                    label="Business Category"
                    placeholder="Select category"
                    data={[
                      { value: "Office Supplies", label: "Office Supplies" },
                      { value: "IT Equipment", label: "IT Equipment" },
                      { value: "Furniture", label: "Furniture" },
                      { value: "Transportation", label: "Transportation" },
                      { value: "Utilities", label: "Utilities" },
                      { value: "Professional Services", label: "Professional Services" },
                      { value: "Raw Materials", label: "Raw Materials" },
                      { value: "Maintenance", label: "Maintenance" },
                      { value: "Catering", label: "Catering" },
                      { value: "Construction", label: "Construction" },
                      { value: "Other", label: "Other" },
                    ]}
                    value={formData.category}
                    onChange={(value) => updateFormData("category", value)}
                    required
                    variant="filled"
                    radius="md"
                  />
                  <Select
                    label="Years in Business"
                    placeholder="Select years"
                    data={[
                      { value: "Less than 1", label: "Less than 1 year" },
                      { value: "1-2", label: "1-2 years" },
                      { value: "3-5", label: "3-5 years" },
                      { value: "6-10", label: "6-10 years" },
                      { value: "More than 10", label: "More than 10 years" },
                    ]}
                    value={formData.yearsInBusiness}
                    onChange={(value) => updateFormData("yearsInBusiness", value)}
                    variant="filled"
                    radius="md"
                  />
                </div>

                <TextInput
                  label="Business License Number (if applicable)"
                  placeholder="License number"
                  value={formData.businessLicense}
                  onChange={(e) => updateFormData("businessLicense", e.target.value)}
                  variant="filled"
                  radius="md"
                />

                <Textarea
                  label="Services/Products Offered"
                  placeholder="Describe the services or products you offer..."
                  value={formData.servicesOffered}
                  onChange={(e) => updateFormData("servicesOffered", e.target.value)}
                  variant="filled"
                  radius="md"
                  autosize
                  minRows={3}
                />

                <Textarea
                  label="Certifications/Qualifications (Optional)"
                  placeholder="List any relevant certifications..."
                  value={formData.certifications}
                  onChange={(e) => updateFormData("certifications", e.target.value)}
                  variant="filled"
                  radius="md"
                  autosize
                  minRows={2}
                />
              </div>
            </div>
          )}

          {/* Step 5: Documents */}
          {active === 4 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Document Upload</h3>
              <p className="text-gray-600 mb-6">Please upload the required documents to complete your registration.</p>
              
              <FileInput
                label="Business Registration Certificate"
                placeholder="Upload business registration"
                accept="image/*,application/pdf"
                value={formData.businessRegistration}
                onChange={(file) => updateFormData("businessRegistration", file)}
                variant="filled"
                radius="md"
                leftSection={<IconUpload size={16} />}
                required
              />

              <FileInput
                label="Tax Certificate/PIN Certificate"
                placeholder="Upload tax certificate"
                accept="image/*,application/pdf"
                value={formData.taxCertificate}
                onChange={(file) => updateFormData("taxCertificate", file)}
                variant="filled"
                radius="md"
                leftSection={<IconUpload size={16} />}
                required
              />

              <FileInput
                label="Bank Statement (Last 3 months)"
                placeholder="Upload recent bank statement"
                accept="image/*,application/pdf"
                value={formData.bankStatement}
                onChange={(file) => updateFormData("bankStatement", file)}
                variant="filled"
                radius="md"
                leftSection={<IconUpload size={16} />}
                required
              />

              {formData.businessLicense && (
                <FileInput
                  label="Business License Document"
                  placeholder="Upload business license"
                  accept="image/*,application/pdf"
                  value={formData.businessLicenseDoc}
                  onChange={(file) => updateFormData("businessLicenseDoc", file)}
                  variant="filled"
                  radius="md"
                  leftSection={<IconUpload size={16} />}
                />
              )}

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Document Requirements:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• All documents must be valid and current</li>
                  <li>• Documents should be clear and readable</li>
                  <li>• Accepted formats: PDF, JPG, PNG</li>
                  <li>• Maximum file size: 5MB per document</li>
                  <li>• Documents will be verified within 2-3 business days</li>
                </ul>
              </div>
            </div>
          )}

          {/* Step 6: Review & Complete */}
          {active === 5 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Review & Complete</h3>
              
              {/* Review Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Paper p="md" className="bg-gray-50">
                  <h4 className="font-medium text-gray-900 mb-3">Basic Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><strong>Company:</strong> {formData.companyName}</p>
                    <p><strong>Contact:</strong> {formData.contactPersonName}</p>
                    <p><strong>Email:</strong> {formData.email}</p>
                    <p><strong>Phone:</strong> {formData.phone}</p>
                    <p><strong>Category:</strong> {formData.category}</p>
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
                    <p><strong>Tax ID:</strong> {formData.taxId}</p>
                    {formData.vatNumber && <p><strong>VAT Number:</strong> {formData.vatNumber}</p>}
                  </div>
                </Paper>

                <Paper p="md" className="bg-gray-50">
                  <h4 className="font-medium text-gray-900 mb-3">Banking Details</h4>
                  <div className="space-y-2 text-sm">
                    <p><strong>Bank:</strong> {formData.bankName}</p>
                    <p><strong>Account Name:</strong> {formData.accountName}</p>
                    <p><strong>Account Number:</strong> {formData.accountNumber}</p>
                    {formData.swiftCode && <p><strong>SWIFT:</strong> {formData.swiftCode}</p>}
                  </div>
                </Paper>
              </div>

              {/* Terms and Agreements */}
              <div className="space-y-4 border-t pt-6">
                <Checkbox
                  label="I agree to the Supplier Terms and Conditions and Privacy Policy"
                  checked={formData.termsAccepted}
                  onChange={(event) => updateFormData("termsAccepted", event.currentTarget.checked)}
                  required
                />
                <Checkbox
                  label="I agree to abide by the Supplier Code of Conduct"
                  checked={formData.supplierCode}
                  onChange={(event) => updateFormData("supplierCode", event.currentTarget.checked)}
                  required
                />
              </div>

              <Textarea
                label="Additional Notes (Optional)"
                placeholder="Any additional information..."
                value={formData.notes}
                onChange={(e) => updateFormData("notes", e.target.value)}
                variant="filled"
                radius="md"
                autosize
                minRows={3}
              />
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
            
            {active < 5 ? (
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
                disabled={!formData.termsAccepted || !formData.supplierCode}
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
