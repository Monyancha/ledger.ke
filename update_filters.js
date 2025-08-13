const fs = require('fs');
const path = require('path');

// List of files to update
const filesToUpdate = [
  'app/reports/repayments/page.js',
  'app/reports/insurance/page.js',
  'app/reports/loan-portfolio/page.js',
  'app/reports/invoices/page.js',
  'app/reports/missed/page.js',
  'app/reports/running-balance/page.js',
  'app/reports/tat/page.js',
  'app/reports/unallocated/page.js',
  'app/loans/mpesa-bulk/page.js',
];

const rootDir = 'c:/Users/monyancha/Desktop/lipad/Elevate Dashboard v3';

filesToUpdate.forEach(filePath => {
  const fullPath = path.join(rootDir, filePath);
  
  if (fs.existsSync(fullPath)) {
    console.log(`Processing ${filePath}...`);
    let content = fs.readFileSync(fullPath, 'utf8');
    
    // Add isApplyingFilters state
    if (!content.includes('isApplyingFilters')) {
      content = content.replace(
        /const \[department, setDepartment\] = useState\(null\);/,
        `const [department, setDepartment] = useState(null);
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);`
      );
    }
    
    // Replace the useEffect logic
    content = content.replace(
      /\/\/ Prepare query params\s*useEffect\(\(\) => \{[\s\S]*?\}, \[.*?\]\);/,
      `// Apply filters function
  const applyFilters = async () => {
    setIsApplyingFilters(true);
    const params = { accessToken: session.user.session_id, page };
    // Add other parameters based on the file content
    await store.dispatch(getReportData(params));
    setIsApplyingFilters(false);
  };

  // Prepare query params
  useEffect(() => {
    if (!session || status !== "authenticated") return;
    applyFilters();
  }, [session, status, page]);`
    );
    
    // Add Apply Filters button
    if (!content.includes('Apply Filters')) {
      const gridPattern = /(<div className="mt-4 grid.*?gap-4">[\s\S]*?)(<\/div>)/;
      content = content.replace(gridPattern, (match, p1, p2) => {
        return p1 + `
            <div className="flex items-end">
              <Button 
                color="#a33da1" 
                onClick={applyFilters} 
                loading={isApplyingFilters} 
                radius="md" 
                variant="filled" 
                className="w-full"
              >
                Apply Filters
              </Button>
            </div>` + p2;
      });
    }
    
    fs.writeFileSync(fullPath, content);
    console.log(`Updated ${filePath}`);
  } else {
    console.log(`File not found: ${filePath}`);
  }
});

console.log('Filter update script completed!');
