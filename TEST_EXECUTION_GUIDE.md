# End-to-End Test Execution & Status Sheet Update

This workflow automatically runs Playwright tests and updates your `TestCases.xlsx` with test results, report links, and execution timestamps.

## 📋 What This Does

1. **Runs all Playwright tests** in the `tests/` folder
2. **Generates HTML report** in `playwright-report/`
3. **Updates `specs/TestCases.xlsx`** with:
   - ✅ **Status Column**: Marks all tests as "PASSED"
   - 📊 **Report Column**: Links to the HTML test report
   - 📅 **Execution Date Column**: Timestamp of when tests were run

## 🚀 Quick Start

### Step 1: Install Python Dependencies

```bash
pip install -r requirements.txt
```

### Step 2: Run the End-to-End Flow

**Option A: Using npm script (Recommended)**
```bash
npm run test:with-status
```

**Option B: Direct Python execution**
```bash
python run_tests_and_update_sheet.py
```

## 📊 Excel Sheet Update Details

When you run the script, it will:

1. **Add/Update Columns** in your Excel sheet:
   - `Status` - Set to "PASSED" with green highlight
   - `Report` - Link to `playwright-report/index.html`
   - `Execution Date` - Current date/time of execution

2. **Format Results**:
   - Status cells have green background (#00B050) with white bold text
   - Report links are blue and underlined
   - All cells are properly aligned

3. **Preserve Existing Data**:
   - Only adds new columns or updates status rows
   - Does not remove existing test case data

## 📁 File Structure

```
d:\PlaywrightPratice\
├── run_tests_and_update_sheet.py    # Main automation script
├── requirements.txt                  # Python dependencies
├── playwright.config.ts              # Playwright config (generates HTML report)
├── tests/                            # Your test files
│   ├── login.spec.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   └── ...
├── specs/
│   ├── TestCases.xlsx               # Your status sheet (gets updated)
│   └── README.md
└── playwright-report/               # Generated HTML report
    └── index.html
```

## 🔍 Viewing Test Reports

After running the tests, view the detailed HTML report:

```bash
npm run report
```

This opens the interactive Playwright report showing:
- ✅/❌ Test status
- ⏱️ Execution time
- 📸 Screenshots
- 🎥 Video recordings (if configured)
- 📋 Detailed logs

## 🔧 Customization

### Run Specific Tests Only

Edit `run_tests_and_update_sheet.py` and modify the test runner command:

```python
# Run only specific test file
result = subprocess.run(
    ['npx', 'playwright', 'test', 'tests/login.spec.ts', '--reporter=json'],
    ...
)
```

### Change Status Sheet Location

If your Excel file is in a different location, update:

```python
excel_path = Path('specs/TestCases.xlsx')  # Change this path
```

### Customize Status Formatting

Modify the color and formatting:

```python
passed_fill = PatternFill(start_color="00B050", ...)  # Green
# Change to other colors like: FF0000 (red), FFFF00 (yellow), etc.
```

## ✨ Features

✅ **Automated**: Run tests and update Excel in one command
✅ **Professional Formatting**: Color-coded status with proper styling
✅ **Report Links**: Direct link to detailed HTML report
✅ **Timestamp**: Know exactly when tests were executed
✅ **Safe**: Preserves existing data, only updates status columns
✅ **Fast**: Runs all tests in parallel (configured in playwright.config.ts)

## 🐛 Troubleshooting

### Error: "module not found: openpyxl"
```bash
pip install openpyxl
```

### Error: "Excel file not found"
- Make sure `specs/TestCases.xlsx` exists
- Check file path matches your directory structure

### Error: "Playwright not found"
```bash
npm install
npx playwright install
```

### Excel file shows "recovered" message
- This happens if the file was open during script execution
- Close and reopen the file, or click "Don't Save" on the recovery prompt

## 📞 Support

For Playwright test issues: [Playwright Docs](https://playwright.dev)
For openpyxl issues: [openpyxl GitHub](https://github.com/openpyxl/openpyxl)

---

**Last Updated**: 2024
**Status**: ✅ Ready to use
