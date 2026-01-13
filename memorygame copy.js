//display tabs
$(function () {
    $("#tabs").tabs();
   });

$(document).ready(() => {
    let player_name;
    let num_cards=48;
    let game_board=document.querySelector('#cards');
    let display_images=[];
    //Pre-load images to Imagearray
    let imageArray = [];
  for (let i = 0;i <24; i++) {
    imageArray.push('images/card_${i}.png');
    imageArray.push('images/card_${i}.png');
  }
//   imageArray.push('images/blank.png');
//   imageArray.push(`images/back.png`);

//Save Settings
$( "#save_settings" ).click( () => {
 //alert("here");
  player_name=$("#player_name").val();
  num_cards=$("#num_cards").val();
   if(player_name===""){
    $("#player_name").next().text( "Please enter a Player name." );
    $("#player_name").focus();
 }else{
    setCookie(player_name,num_cards);
    getCookieByName();
    $('#tabs').tabs({ active: 0 });
}
});

const createGameBoard = (game_board,imageArray) => {
 
    display_images=[];

    for (let i = 0; i < num_cards; i++) {
        let atag = document.createElement("a");
        atag.setAttribute("id", imageArray[i]);
        atag.setAttribute("href", "#");
        let img = document.createElement("img");
        img.setAttribute("src", "./images/back.png");
        // img.setAttribute("data-id", i);
        img.setAttribute("id", i);
        atag.appendChild(img)
        game_board.appendChild(atag)
        display_images.push(imageArray[i]);
   
    }
  shuffleCards();
}
const shuffleCards =() => {
    display_images.sort(()=> 0.5-Math.random());
}
function flipImage() {
    let selected = this.dataset.id;
    if (imgs[selected].getAttribute("src") != './images/blank.png') {
        cardsSelected.push(selectedImages[selected]);
        cardsId.push(selected);
        $(document.getElementById(selected)).attr('src', './images/back.png').fadeOut(500, function () {
            $(document.getElementById(selected)).attr('src', selectedImages[selected]).fadeIn(500);
            if (cardsId.length === 2) {
                setTimeout(checkForMatch, 1000);
            }
        });
        }
    }
const displayBoard = (game_board,imageArray) => {
    
    createGameBoard(game_board,imageArray);
   }
displayBoard(game_board,imageArray);
let imgs=document.querySelectorAll("img");
 Array.from(imgs).forEach(img =>
 img.addEventListener("click",flipImage));

});

//save player name and number of cards in the session cookie
const setCookie = (player_name,num_cards) => {
    document.cookie = "player_name="+player_name;
    document.cookie = "num_cards="+num_cards;
   };
  
   //get Player name in header
 const getCookieByName = () => {
    var cookie=document.cookie;
	let cookieValue = {};
    cookie.split(';').forEach(function(item) {
    let [key,value] = item.split('=');
    cookieValue[key.trim()] = value;
  })
 player_name=cookieValue['player_name'] ;
 num_cards=cookieValue['num_cards'] ;
  document.getElementById('player').innerHTML = "Player : "+player_name;
 };










 