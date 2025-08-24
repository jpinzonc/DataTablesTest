$(document).ready(function() {
    $('#formated_Table').DataTable({
        fixedColumns: {
            start: 2,
            end: 1
        },
        paging: true,
        scrollCollapse: true,
        scrollX: true,
        scrollY: 800, 
        info: true,
        search: {
            search: 'Singapore'
        
        },
        "lengthMenu": [[10, 20, 50, 100, -1], [10, 20, 50, 100, "All"]]
    });
});