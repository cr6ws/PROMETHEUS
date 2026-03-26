function calculatePayroll() {
    var employeeName = document.getElementById("employeeName").value;
    var dailyRate = document.getElementById("dailyRate").value;
    var workingDays = document.getElementById("workingDays").value;


    var grossPay = parseFloat(dailyRate) * workingDays;

    var pagibig_contribution = 0;
    if (grossPay <= 1500) {
        pagibig_contribution = grossPay* 0.01 + grossPay * 0.02;
    } else {
        pagibig_contribution = grossPay * 0.02 + 100;
    }

    var philhealth_contribution = 0;
    if (grossPay <= 10000) {
        philhealth_contribution = 137.50;
    } else if (grossPay >= 40000) {
        philhealth_contribution = 1100;
    } else {
        philhealth_contribution = grossPay * 0.055;
    }

    var sss_contribution = 0;
    if (grossPay <= 2250) {
        sss_contribution = 240;
    } else if (grossPay > 2250 && grossPay <= 19750) {
        sss_contribution = (grossPay * 0.11).toFixed(2);
    } else if (grossPay >= 19750) {
        sss_contribution = 2400;
    }
    
    var netPay = grossPay -  pagibig_contribution - philhealth_contribution - sss_contribution;
  
    var table = document.getElementById("payrollTable").getElementsByTagName("tbody")[0];
    var newRow = table.insertRow();
    var nameCell = newRow.insertCell(0);
    var hoursCell = newRow.insertCell(1);
    var rateCell = newRow.insertCell(2);
    var payCell = newRow.insertCell(3);
    var pgCell = newRow.insertCell(4);
    var phCell = newRow.insertCell(5);
    var sssCell = newRow.insertCell(6);
    var netCell = newRow.insertCell(7);
    nameCell.innerHTML = employeeName;
    hoursCell.innerHTML = dailyRate;
    rateCell.innerHTML = workingDays;
    payCell.innerHTML = grossPay;
    pgCell.innerHTML = pagibig_contribution;
    phCell.innerHTML = philhealth_contribution;
    sssCell.innerHTML = sss_contribution;
    netCell.innerHTML = netPay;
  }
  
  function printPayroll() {
    var printWindow = window.open('', '', 'height=500,width=800');
    var headerHtml = '<h1 style="background-color:black; text-align: center; height: 20vh;"><img src="Promlog.png" style="width: 40vh; height: 40vh; margin-top: -7vh;"></h1>';
    var headerHtml2 = '<h2 style="position: static; background-color: dimgray; color: white; text-align: center; width: 50vw; height: 5vh; margin-left: 0vw; margin-top: -1vh; border: 5px solid black; padding-top: 20px;">PAYROLL SYSTEM</h2>';
    var tableStyles = '<style>';
    tableStyles += 'table { border-collapse: collapse; width: 100%; }';
    tableStyles += 'th, td { text-align: left; padding: 8px; border: 1px solid black;}';
    tableStyles += 'tr:nth-child(even) { background-color: #f2f2f2; }';
    tableStyles += 'th { background-color: black; color: white; }';
    tableStyles += '</style>';
    var footerHtml = '<hr style="position:relative; top: 30%;"><p style="position:relative; top: 30%; font-weight: bolder;">Generated on ' + new Date().toLocaleString() + '</p>';
  
    var payrollTable = document.getElementById("payrollTable");
    var payrollTableHtml = payrollTable.outerHTML;
    var tableDivHtml = '<div style="border: 5px solid black; padding: 10px;">' + tableStyles + payrollTableHtml + '</div>';
    var fullHtml = headerHtml + headerHtml2 + tableDivHtml + footerHtml;
    
    printWindow.document.write(fullHtml);
    printWindow.print();
  }
  