function Pagination({

currentPage,

setCurrentPage,

totalPages

}) {

function previousPage() {

if (
currentPage > 1
) {

setCurrentPage(
currentPage - 1
);

}

}

function nextPage() {

if (
currentPage < totalPages
) {

setCurrentPage(
currentPage + 1
);

}

}

return (

<div className="pagination">

<button
onClick={previousPage}
>

Previous

</button>

<span>

Page

{currentPage}

of

{totalPages}

</span>

<button
onClick={nextPage}
>

Next

</button>

</div>

);

}

export default Pagination;