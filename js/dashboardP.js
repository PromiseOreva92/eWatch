    // Call functions
        $(document).ready(function() {

           var currentPage = 1;
           var pageSize = 20; // Number of items per page
       // Initial data load
          fetchLGA(currentPage, pageSize)
          searchTable();
          renderChart();
          fetchPresDetails(currentPage, pageSize);

    // Fetch Page with Pagination
    function fetchLGA(page, limit) {
        $.ajax({
            url: 'php/presidential_lga.php',
            type: 'GET',
            data: { page: page, limit: limit},
            dataType: 'json',
            success: function(response) {
              displayData(response.items);
              /*
                 // Clear existing table data
                    $('#myTable tbody').empty();

                    // Populate the table dynamically
                    $.each(response.items, function(index, row) {
                        var newRow = '<tr><td>' + row.LGA + '</td><td>' + row.PDP + '</td><td>' + row.APC + '</td><td>' + row.LP + '</td></tr>';
                        // Add more cells as needed

                        $('#myTable tbody').append(newRow);
                 */   });
                },
                error: function(error) {
                    console.log('Error loading data: ' + error);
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
    
    
     // Fetch Page with Pagination
    function fetchPresDetails(page, limit) {
        $.ajax({
            url: 'php/pres_details.php',
            type: 'GET',
            data: { page: page, limit: limit},
            dataType: 'json',
            success: function(response) {
                 // Clear existing table data
                    $('#myTable tbody').empty();

                    // Populate the table dynamically
                    $.each(response.items, function(index, row) {
                        var newRow = '<tr><td>' + row.Accreditted_Voters + '</td><td>' + row.Void_Votes + '</td><td>' + row.Total_Votes + '</td><td>' + row.Polling_Unit + '</td></tr>';
                        // Add more cells as needed

                        $('#myTable tbody').append(newRow);
                },
                error: function(error) {
                    console.log('Error loading data: ' + error);
                }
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

    // Fetch data and render chart
    function renderChart(){
    $.ajax({
        url: 'php/presidential_lga.php',
        method: 'GET',
        success: function(data) {
            var ctx = document.getElementById('myChart').getContext('2d');
            var chart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: data.map(item => item.PDP),
                    datasets: [{
                        label: 'PDP',
                        data: data.map(item => item.PDP),
                        backgroundColor: 'rgba(75, 192, 192, 0.2)',
                        borderColor: 'rgba(75, 192, 192, 1)',
                        borderWidth: 1
                    }]
                },
                options: {
                    // Chart options
                }
            });
        },
        error: function(error) {
            console.error('Error fetching data:', error);
        }
    });
}
}); 