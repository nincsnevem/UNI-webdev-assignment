export function characterCard(obj){


    const cardObj = document.createElement("a");
    cardObj.classList.add("container");
    const imgObj = document.createElement("img");
    imgObj.classList.add("thumbnail");
    const titleObj = document.createElement("p");
    titleObj.classList.add("title");
    const statusObj = document.createElement("span");
    statusObj.classList.add("status");
    const nameObj = document.createElement("span");
    nameObj.classList.add("name");
    const descriptionObj = document.createElement("p");
    descriptionObj.classList.add("description");

    imgObj.src = obj.image;
    statusObj.textContent = obj.status;
    nameObj.textContent = obj.name;
    descriptionObj.textContent = `Location: ${obj.location.name}`;

    titleObj.append(nameObj, " - ", statusObj);
    cardObj.append(imgObj, titleObj, descriptionObj);
    cardObj.id = obj.id;
    cardObj.href = `./characterInfo.html?id=${obj.id}`;



    return cardObj;
}


export function characterInfoCard(obj){

    const wantedData = ["status", "species", "type", "gender", "origin", "location"]


    const table = document.createElement("table");
    
    const section = document.createElement("section");
    section.classList.add("card")

    const mainInfo = document.createElement("div");
    mainInfo.classList.add("main-info");

    const img = document.createElement("img");
    img.src = obj.image;

    const name = document.createElement("p");
    name.classList.add("name");
    name.textContent = `Name : ${obj.name}`;

    const id = document.createElement("p")
    id.classList.add("id")
    id.textContent = `ID : ${obj.id}`;

    const div = document.createElement("div")


    Object.entries(obj).forEach(element => {
        if(wantedData.includes(element[0])){
            let tr = document.createElement("tr");
            let td1 = document.createElement("td");
            let td2 = document.createElement("td");



            td1.textContent = element[0];

            if(element[1] === ""){
                td2.textContent = "unknown";
            }
            else if(typeof element[1] === "object"){
                td2.textContent = element[1].name;
            }
            else{
                td2.textContent = element[1];
            }
            

            tr.append(td1, td2);
            table.append(tr);
            
        }
    });


    div.append(name, id);
    mainInfo.append(img, div);
    section.append(mainInfo, table);

    return section
}