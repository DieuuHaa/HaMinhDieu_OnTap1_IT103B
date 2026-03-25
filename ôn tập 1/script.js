// let songs=[
    //     {id:1, name: "Vạn vật như muốn ta bên nhau",  singer: "RIO"},
    //     {id:2, name: "Nơi này có anh",  singer: "Sơn Tùng MTP"},
    //     {id:3, name: "Một đời",  singer: "Bùi Trường Linh"},
    //     {id:4, name: "Phép màu",  singer: "Nguyễn Hùng"},
    // ];
    // localStorage.setItem("songs",JSON.stringify(songs));
    let songs=JSON.parse(localStorage.getItem("songs")) || [];
    let editId=null;
   
    function renderSongs(songs) {
    let songTable = document.getElementById("songTable");
    songTable.innerHTML = '';

    songs.forEach(ele => {
        let trElement = document.createElement("tr"); 

        trElement.innerHTML = `
            <td>${ele.id}</td>
            <td>${ele.name}</td>
            <td>${ele.singer}</td>
            <td>
                <button onclick="updateSongs(${ele.id})">Sửa</button>
                <button onclick="deleteSongs(${ele.id})">Xóa</button>
            </td>
        `;

        songTable.appendChild(trElement);
    });
}

renderSongs(songs);

    function handleSubmit() {
        let songName=document.getElementById("songs").value;
        let songSinger=document.getElementById("singer").value;
        if (editId!==null) {
            let findSong=songs.findIndex(ele=>ele.id===editId);
            if (findSong!==-1) {
                songs[findSong].name=songName;
                songs[findSong].singer=songSinger;
                localStorage.setItem("songs",JSON.stringify(songs));
                renderSongs(songs);
                reset();
            } else {
                alert("Không tìm thấy!!");
                return;
            }
        } else {
             if (!songName||!songSinger) {
            alert("Không được để thông tin rỗng");
            return;
            }
            let newSong={
                id:songs.length===0? 1 : songs[songs.length-1].id+1,
                name:songName,
                singer:songSinger,
            };
            songs.push(newSong);
            localStorage.setItem("songs",JSON.stringify(songs));
            document.getElementById("songs").value='';
            document.getElementById("singer").value='';
            renderSongs(songs);
        }

    };
    function reset() {
         document.getElementById("songs").value='';
        document.getElementById("singer").value='';
        editId=null;
        document.getElementById("submitBtn").innerHTML="Thêm";
        document.getElementById("formTitle").innerHTML="🎵 Thêm bài hát";
    }
    function deleteSongs(id) {
        let findIndexSong=songs.findIndex(ele=>ele.id===id);

        if (findIndexSong!==-1) {
            let check=confirm("Bạn có chắc chắn muốn xóa?");
            if (check) {
                songs.splice(findIndexSong,1);
                localStorage.setItem("songs",JSON.stringify(songs));
                renderSongs(songs);
            } else {
                alert("Hủy xóa!!!");
                return;
            }
        } else {
            alert("Không tìm thấy bài hát muốn xóa!!!");
            return;
        }
    }

    function updateSongs(id) {
        let findId=songs.find(ele=>ele.id===id);
        editId=id;
        document.getElementById("songs").value = findId.name;
        document.getElementById("singer").value = findId.singer;
        document.getElementById("songs").focus();

        document.getElementById("submitBtn").innerHTML="Cập nhật";
        document.getElementById("formTitle").innerHTML="Chỉnh sửa bài hát";
    };

    function searchSongs() {
        let searchValue=document.getElementById("search").value;
        let songSearch=songs.filter(ele=>ele.name.toLowerCase().includes(searchValue.toLowerCase()));
    if (songSearch.length!==0) {
        renderSongs(songSearch);
    } else {
        document.getElementById("songTable").innerHTML="Không có bài cần tìm";
    }        

    }
