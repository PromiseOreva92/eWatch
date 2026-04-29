    // Call functions
        $(document).ready(function() {

           var currentPage = 1;
           var pageSize = 20; // Number of items per page
       // Initial data load
          fetchPaginatedData(currentPage, pageSize)
          searchTable();

    // Fetch Page with Pagination
    function fetchPaginatedData(page, limit) {
        $.ajax({
            url: 'php/gubernatorial_polling_unit.php',
            type: 'GET',
            data: { page: page, limit: limit},
            dataType: 'json',
            success: function(response) {
                displayData(response.items);
                renderPagination(response.totalPages);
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
            row += '<td>' + item.Ward + '</td>';
            row += '<td>' + item.Polling_Unit + '</td>';
            row += '<td>' + item.PDP + '</td>';
            row += '<td>' + item.APC + '</td>';
            row += '<td>' + item.LP + '</td>';
            row += '</tr>';
            tableBody.append(row);
        });
    }

   // Render Pagnation
    function renderPagination(totalPages) {
    var pagination = $('#pagination');
    pagination.empty(); // Clear existing pagination controls

    var startPage = 1;
    var endPage = Math.min(totalPages, 10); // Limit to 10 visible pages

    // Previous link
    var prevLink = $('<a>').addClass('page-link').text('Previous');
    prevLink.click(function() {
        if (currentPage > 1) {
            currentPage--;
            renderPagination(totalPages); // Re-render pagination
            fetchPaginatedData(currentPage, pageSize);
        }
    });
    pagination.append(prevLink);

    for (var i = startPage; i <= endPage; i++) {
        var pageLink = $('<a>').addClass('page-link').text(i);
        
        // Add active class to the current page
        if (i === currentPage) {
            pageLink.addClass('active');
        }

        pageLink.click(function() {
            currentPage = parseInt($(this).text());
            renderPagination(totalPages); // Re-render pagination
            fetchPaginatedData(currentPage, pageSize);
        });
        pagination.append(pageLink);
    }

    // Next link
    var nextLink = $('<a>').addClass('page-link').text('Next');
    nextLink.click(function() {
        if (currentPage < totalPages) {
            currentPage++;
            renderPagination(totalPages); // Re-render pagination
            fetchPaginatedData(currentPage, pageSize);
        }
    });
    pagination.append(nextLink);
}

}); 