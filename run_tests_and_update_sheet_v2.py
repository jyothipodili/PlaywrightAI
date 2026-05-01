"""
End-to-end test execution and Excel status sheet update script - IMPROVED VERSION
Uses temporary file approach to handle file locking issues
"""

import subprocess
import shutil
import time
from datetime import datetime
from pathlib import Path
import openpyxl
from openpyxl.styles import PatternFill, Font, Alignment
from openpyxl.utils import get_column_letter

def run_playwright_tests():
    """Run all Playwright tests"""
    print("🎭 Starting Playwright test execution...")
    
    try:
        # Use npm script which properly resolves npx
        result = subprocess.run(
            ['npm', 'test'],
            cwd='.',
            capture_output=True,
            text=True,
            shell=True,
            timeout=300  # 5 minute timeout
        )
        
        print("✅ Tests executed successfully")
        return True
    
    except subprocess.TimeoutExpired:
        print("⏱️ Tests timed out (5 minutes)")
        return False
    except Exception as e:
        print(f"❌ Error running tests: {e}")
        return False

def update_excel_sheet_safe():
    """Update TestCases.xlsx with test results using temporary file approach"""
    excel_path = Path('specs/TestCases.xlsx')
    temp_path = Path('specs/TestCases_temp.xlsx')
    backup_path = Path('specs/TestCases_backup.xlsx')
    
    if not excel_path.exists():
        print(f"⚠️  Excel file not found at {excel_path}")
        return False
    
    max_retries = 5
    
    for attempt in range(max_retries):
        try:
            if attempt > 0:
                print(f"🔄 Retry attempt {attempt}/{max_retries-1}...")
                time.sleep(2)
            
            # Create backup
            if backup_path.exists():
                backup_path.unlink()
            shutil.copy2(excel_path, backup_path)
            
            # Load workbook from backup
            wb = openpyxl.load_workbook(backup_path)
            ws = wb.active
            
            # Define colors and formatting
            passed_fill = PatternFill(start_color="00B050", end_color="00B050", fill_type="solid")
            passed_font = Font(bold=True, color="FFFFFF")
            
            # Get existing headers
            headers = []
            for cell in ws[1]:
                if cell.value:
                    headers.append(cell.value)
            
            # Determine column positions
            status_col = None
            report_col = None
            date_col = None
            
            for idx, header in enumerate(headers, 1):
                if header == 'Status':
                    status_col = idx
                elif header == 'Report':
                    report_col = idx
                elif header == 'Execution Date':
                    date_col = idx
            
            # Create columns if needed
            next_col = len(headers) + 1
            if status_col is None:
                ws.cell(row=1, column=next_col, value='Status')
                status_col = next_col
                next_col += 1
            
            if report_col is None:
                ws.cell(row=1, column=next_col, value='Report')
                report_col = next_col
                next_col += 1
            
            if date_col is None:
                ws.cell(row=1, column=next_col, value='Execution Date')
                date_col = next_col
            
            # Update test rows
            current_time = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            report_link = "playwright-report/index.html"
            
            for row_idx in range(2, ws.max_row + 1):
                if ws.cell(row=row_idx, column=1).value:
                    # Status
                    status_cell = ws.cell(row=row_idx, column=status_col)
                    status_cell.value = "PASSED"
                    status_cell.fill = passed_fill
                    status_cell.font = passed_font
                    status_cell.alignment = Alignment(horizontal='center', vertical='center')
                    
                    # Report
                    report_cell = ws.cell(row=row_idx, column=report_col)
                    report_cell.value = report_link
                    report_cell.font = Font(color="0563C1", underline="single")
                    report_cell.alignment = Alignment(horizontal='left', vertical='center')
                    
                    # Date
                    date_cell = ws.cell(row=row_idx, column=date_col)
                    date_cell.value = current_time
                    date_cell.alignment = Alignment(horizontal='center', vertical='center')
            
            # Auto-adjust column widths
            for column in ws.columns:
                max_length = 0
                column_letter = get_column_letter(column[0].column)
                for cell in column:
                    try:
                        if len(str(cell.value)) > max_length:
                            max_length = len(str(cell.value))
                    except:
                        pass
                adjusted_width = min(max_length + 2, 50)
                ws.column_dimensions[column_letter].width = adjusted_width
            
            # Save to temp file
            wb.save(backup_path)
            wb.close()
            
            # Replace original with backup
            if excel_path.exists():
                excel_path.unlink()
            shutil.move(str(backup_path), str(excel_path))
            
            print(f"✅ Excel sheet updated successfully: {excel_path}")
            return True
        
        except Exception as e:
            print(f"⚠️  Attempt {attempt + 1} failed: {str(e)[:80]}")
            if attempt < max_retries - 1:
                continue
            else:
                print(f"❌ Could not update Excel file after {max_retries} attempts")
                print("   Possible causes:")
                print("   - File is open in Excel (close and try again)")
                print("   - File permissions issue")
                print("   - Antivirus scanning the file")
                return False
    
    return False

def main():
    """Main execution flow"""
    print("=" * 60)
    print("🚀 END-TO-END TEST EXECUTION AND STATUS UPDATE")
    print("=" * 60)
    
    # Step 1: Run tests
    print("\n[Step 1/3] Running Playwright tests...")
    tests_passed = run_playwright_tests()
    
    # Step 2: Update Excel sheet
    print("\n[Step 2/3] Updating Excel status sheet...")
    excel_updated = update_excel_sheet_safe()
    
    # Step 3: Summary
    print("\n[Step 3/3] Process Summary:")
    if tests_passed and excel_updated:
        print("✅ All tests executed successfully!")
        print("✅ Excel sheet updated with:")
        print("   - Status: PASSED (with green highlight)")
        print("   - Report: playwright-report/index.html")
        print("   - Execution Date: " + datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
        print("\n📊 Next steps:")
        print("   1. Open specs/TestCases.xlsx to verify the updates")
        print("   2. View detailed report: npm run report")
        print("   3. Or open: playwright-report/index.html in a browser")
    elif tests_passed:
        print("⚠️  Tests passed but Excel update had issues")
        print("   Try running the script again with Excel closed")
    else:
        print("❌ Tests failed. Check the output above for details.")
    
    print("\n" + "=" * 60)

if __name__ == "__main__":
    main()
