let movies = [
    // {
    //     id: 1,
    //     title: "Dune: Part Two",
    //     titleVi: "Dune: Hành tinh cát - Phần 2",
    //     genres: "Hành động,viễn tưởng",
    //     duration: 166,
    //     releaseDate: "01/03/2024",
    //     status: 1, //0: đã chiếu, 1: đang chiếu, 2: Sắp chiếu
    //     posterUrl: "../assets/images/film-1.jpg",
    //     description: "Tiếp nối phần trước, Paul Atreides hợp nhất với Fremen để trả thù gia tộc Harkonnen và đối mặt với số phận của vũ trụ.",
    //     ticketPrice: 95000,
    // },
    {
        id: 2,
        title: "Kung Fu Panda 4",
        titleVi: "Kung Fu Panda 4",
        genres: "Hoạt hình, Hài",
        duration: 94,
        releaseDate: "08/03/2024",
        status: 1, //0: đã chiếu, 1: đang chiếu, 2: Sắp chiếu
        posterUrl: "../assets/images/film-2.png",
        description: "Po tiếp tục hành trình trở thành Chiến binh Rồng, đối mặt với kẻ thù mới và tìm ra người kế nhiệm.",
        ticketPrice: 80000,
    },
    {
        id: 3,
        title: "Godzilla x Kong: The New Empire",
        titleVi: "Godzilla x Kong: Đế Chế Mới",
        genres: "Hành động, viễn tưởng",
        duration: 155,
        releaseDate: "29/03/2024",
        status: 2, //0: đã chiếu, 1: đang chiếu, 2: Sắp chiếu
        posterUrl: "../assets/images/film-3.png",
        description: "Godzilla và Kong hợp sức chống lại mối đe dọa mới từ lòng đất.",
        ticketPrice: 80000,
    },
    {
        id: 4,
        title: "Mai",
        titleVi: "Mai",
        genres: "Tâm lý, Tình cảm",
        duration: 131,
        releaseDate: "10/02/2024",
        status: 0, //0: đã chiếu, 1: đang chiếu, 2: Sắp chiếu
        posterUrl: "../assets/images/film-4.png",
        description: "Câu chuyện về một người phụ nữ mạnh mẽ đối mặt với những biến cố trong cuộc sống",
        ticketPrice: 80000,
    },
    {
        id: 5,
        title: "Exhuma",
        titleVi: "Exhuma: Quật Mộ Trùng Ma",
        genres: "Kinh dị, Bí ẩn",
        duration: 134,
        releaseDate: "15/03/2024",
        status: 1, //0: đã chiếu, 1: đang chiếu, 2: Sắp chiếu
        posterUrl: "../assets/images/film-5.png",
        description: "Một nhóm chuyên gia phong thủy khai quật mộ cổ và đối mặt với lời nguyền đáng sợ.",
        ticketPrice: 80000,
    },
    {
        id: 6,
        title: "Dune",
        titleVi: "Dune: Hành Tinh Cát",
        genres: "Kịch tính, Viễn tưởng",
        duration: 133,
        releaseDate: "15/03/2024",
        status: 1, //0: đã chiếu, 1: đang chiếu, 2: Sắp chiếu
        posterUrl: "../assets/images/backGround-page.png",
        description: "Câu chuyện về cuộc hành trình của Paul Atreides, một chàng trai trẻ tài năng và rực rỡ, sinh ra với số phận vĩ đại vượt quá sự hiểu biết của mình.",
        ticketPrice: 80000,
    },
];

localStorage.setItem("movies", JSON.stringify(movies));
let listMovie = JSON.parse(localStorage.getItem("movies")) || [];


let btnManager = document.getElementById("btn-manager");

let listTable = document.getElementById("list-item");
let tarStatus = document.querySelector(".tar-status");

let btnAdd = document.getElementById("btn-add");
//add
let containerAdd = document.getElementById("container-add");
let btnClose = document.getElementById("close");
let btnCancel = document.getElementById("btn-cancel");

//Update
let containerUpdate = document.getElementById("container-update");
//close-update
let btnCloseUpdate = document.getElementById("close-update");
let btnCancelUpdate = document.getElementById("btn-cancel-update");



//status
const getStatusBadge = (statusId) => {
    let text = "";
    let className = "";
    switch (statusId) {
        case 0:
            text = "Đã chiếu";
            className = "end-status";
            break;
        case 1:
            text = "Đang chiếu";
            className = "tar-status";
            break;
        case 2:
            text = "Sắp chiếu";
            className = "upcoming-status";
            break;
        default:
            text = "Không xác định";
            className = "";
            break;
    }

    return `<div class="${className}">${text}</div>`;
}
//render danh sach
let renderList = () => {
    if(Array.isArray(listMovie)){
        let html = "";
        //render-foreach
        listMovie.forEach((element, index) => {
            let genresButton = element.genres.split(",").map(gen => `<button class="button">${gen.trim()}</button>`).join("");
        
            html += `
                <tr>
                    <td><img class="img" src="${element.posterUrl}"></td>
                    <td>
                        <h3 class="title">${element.title}</h3>
                        <p class="content">${element.titleVi}</p>
                    </td>
                    <td class="status-item">
                        <div class="button-item">
                            ${genresButton}
                        </div>
                        
                    </td>
                    <td class="time">${element.duration} phút</td>
                    <td class="date">${element.releaseDate}</td>
                    <td class="status-item">
                        ${getStatusBadge(element.status)}
                    </td>
                    <td>
                        <img onclick="handleEdit(${index})" class="btn-edit" src="/assets/icons/btnEdit.png">
                        <img id="btn-delete" class="btn-delete" src="/assets/icons/btnDelete.png">
                    </td>
                </tr>
            `;
        });

        listTable.innerHTML = html;
    }
    // btnManager.focus();
}


//Tìm kiếm theo tên film
let btnSearch = document.getElementById("btn-search");
btnSearch.addEventListener("input", () => {
    let inputSearch = btnSearch.value.trim();

    let allMovies = JSON.parse(localStorage.getItem("movies")) || [];  

    listMovie = allMovies.filter((element) => {
        return element.title.toLowerCase().includes(inputSearch.toLowerCase()) || element.titleVi.toLowerCase().includes(inputSearch.toLowerCase());
    });
    renderList();
})


//Tinsh thong so theo status
let totalAllFilm = document.getElementById("totalAllFilm");
let totalFilm = document.getElementById("total");
let statusShowing = document.getElementById("nowShowing");
let statusCommingSoon = document.getElementById("commingSoon");
let statusEnd = document.getElementById("endStatus");

let countTotalFilm = () => {
    totalAllFilm.innerText = listMovie.length;
    totalFilm.innerText = listMovie.length;
    statusShowing.innerText = listMovie.filter(e => e.status === 1).length;
    statusCommingSoon.innerText = listMovie.filter(e => e.status === 2).length;
    statusEnd.innerText = listMovie.filter(e => e.status === 0).length;
}
countTotalFilm();

//lọc theo Status
let btnAll = document.getElementById("btn-all")
let btnShowing = document.getElementById("btn-showing");
let btnCommingSoon = document.getElementById("btn-commingSoon");
let btnEnd = document.getElementById("btn-end");

btnShowing.addEventListener("click", () => {
    let allMovies = JSON.parse(localStorage.getItem("movies")) || [];  

    listMovie = allMovies.filter((element) => {
        return element.status === 1;
    });
    renderList();
});

btnCommingSoon.addEventListener("click", () => {
    let allMovies = JSON.parse(localStorage.getItem("movies")) || [];  

    listMovie = allMovies.filter((element) => {
        return element.status === 2;
    });
    renderList();
});

btnEnd.addEventListener("click", () => {
    let allMovies = JSON.parse(localStorage.getItem("movies")) || [];  

    listMovie = allMovies.filter((element) => {
        return element.status === 0;
    });
    renderList();
});

btnAll.addEventListener("click", () => {
    listMovie = JSON.parse(localStorage.getItem("movies")) || [];  
    renderList();
})
//---------------------

//huy
btnClose.addEventListener("click" , () => {
    containerAdd.style.display = "none";
})
btnCancel.addEventListener("click", () => {
    containerAdd.style.display = "none";
})

//Them - Hien thị bảng
btnAdd.addEventListener("click" , () => {
    containerAdd.style.display = "block";
})





//Edit
btnCancelUpdate.addEventListener("click", () => {
    containerUpdate.style.display = "none";
});
btnCloseUpdate.addEventListener("click", () => {
    containerUpdate.style.display = "none";
});

let handleEdit = (index) => {
    containerUpdate.style.display = "flex";
}


renderList();