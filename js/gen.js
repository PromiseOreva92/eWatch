 
$(document).ready(function() { 
     
   // Search Table currentPage
      $('#searchInput').on('keyup', function(){
        let searchText = $(this).val().toLowerCase();
        
        $('#myTable tbody tr').each(function(){
            let currentRowText = $(this).text().toLowerCase();
            
            if(currentRowText.includes(searchText)){
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    });
   
    
   // Export to PDF
        $('#exportPDF').click(function() {
            var doc = new jsPDF();
            doc.autoTable({ html: '#myTable' });
            doc.save('table.pdf');
        });
   

        // Export to Word
        $('#exportWord').click(function() {
            $('#myTable').wordExport();
        });
        

        // Export to Excel
        $('#exportExcel').click(function() {
            $('#myTable').tableExport({ type: 'excel', escape: 'false' });
        }); 
        
        // Sort table
    $('#myTable th').click(function() {
    var table = $(this).parents('table').eq(0);
    var rows = table.find('tr:gt(0)').toArray().sort(comparer($(this).index()));
    this.asc = !this.asc;
    $(this).find('.sort-icon').toggleClass('fa-chevron-down fa-chevron-up');
    if (!this.asc) {
        rows = rows.reverse();
    }
    for (var i = 0; i < rows.length; i++) {
        table.append(rows[i]);
    }
});

function comparer(index) {
    return function(a, b) {
        var valA = getCellValue(a, index);
        var valB = getCellValue(b, index);
        return $.isNumeric(valA) && $.isNumeric(valB) ? valA - valB : valA.localeCompare(valB);
    };
}

function getCellValue(row, index) {
    return $(row).children('td').eq(index).text();
}
}); 
