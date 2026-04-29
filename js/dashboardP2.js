$(document).ready(function() {
//  loadTable();
            var currentPage = 1;
           var pageSize = 20; // Number of items per page
       // Initial data load
          fetchPaginatedData(currentPage, pageSize)
          

    // Fetch Page with Pagination
    function fetchPaginatedData(page, limit) {
        $.ajax({
            url: 'php/presidential_lga.php',
            type: 'GET',
            data: { page: page, limit: limit},
            dataType: 'json',
            success: function(response) {
                displayData(response.items);
           //     renderPagination(response.totalPages);
            },
            error: function(xhr, status, error) {
                console.error(xhr.responseText);
            }
        });
    }
    
    
    // Display data on Table
    function displayData(items) {
        var tableBody = $('#tableBody');
        tableBody.empty(); // Clear existing data

        $.each(items, function(index, item) {
            var row = '<tr>';
            row += '<td>' + item.LGA + '</td>';
            row += '<td>' + item.PDP + '</td>';
            row += '<td>' + item.APC + '</td>';
            row += '<td>' + item.LP + '</td>';
            row += '</tr>';
            tableBody.append(row);
        });
    }
 
/*function loadTable() {
            $.ajax({
                url: 'php/presidential_lga.php', // Replace with your PHP file name
                type: 'GET',
                dataType: 'json',
                success: function(data) {
                    // Clear existing table data
                    $('#myTable tbody').empty();

                    // Populate the table dynamically
                    $.each(data.items, function(index, row) {
                        var newRow = '<tr><td>' + row.LGA + '</td><td>' + row.PDP + '</td></tr>';
                        // Add more cells as needed

                        $('#myTable tbody').append(newRow);
                    });
                },
                error: function(error) {
                    console.log('Error loading data: ' + error);
                }
            });
        }*/
}