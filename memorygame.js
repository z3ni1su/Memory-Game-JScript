//display tabs
$(function () {

    $("#tabs").tabs();
    
});

$(document).ready(() => {

    //Global Varibles
    let player_name;
    let num_cards=getCookieByName();
    let game_board=document.querySelector('#cards');
    let display_images=[];
    let ImgClicked=[];
    let imgId=[];
    let imgs=[];
    let c=0;
    let match=0;
    let currentScore=0;
    let highScore=getHighScore();

    //Pre-load images to Imagearray
    let imageArray = [];
    for (let i = 0;i <24; i++) {

        imageArray.push(`images/card_${i}.png`);
        imageArray.push(`images/card_${i}.png`);
    }
    imageArray.push('images/blank.png');
    imageArray.push(`images/back.png`);

    //Save Settings
    $( "#save_settings" ).click( () => {
      highScore=0;
        player_name=$("#player_name").val();
        num_cards=$("#num_cards").val();
        if ( player_name==="" ){

            $("#player_name").next().text( "Please enter a Player name." );
            $("#player_name").focus();

        } else{

            setCookie(player_name,num_cards);
            getCookieByName();
            while (game_board.hasChildNodes()) {
                game_board.removeChild(game_board.firstChild);
            }
    
            displayBoard(game_board,imageArray);
            $('#tabs').tabs({ active: 0 });

        }
    });

    // Fliping the card once selected
    function flipImage() {

    let clicked = this.dataset.id;
    if (imgs[clicked].getAttribute("src") != './images/blank.png') {
        
    
        ImgClicked.push(display_images[clicked]);
        imgId.push(clicked);
        let doc=document.getElementById(clicked);
        $(doc).attr('src', './images/back.png');
            //  $(doc).fadeOut("slow");
        $(doc).fadeOut("slow",() => {
            $(document.getElementById(clicked)).attr('src', display_images[clicked]).fadeIn(500);
            if (imgId.length === 2) {
                setTimeout(matchCheck, 300);
            }
        });      
        }
    }

    // Creating new Game Bourd
    function createGameBoard(game_board,imageArray){
     
        display_images=[];
        for (let i = 0; i < num_cards; i++) {

            var a = document.createElement("a");
            let img = document.createElement("img");
            a.setAttribute("id", imageArray[i]);
            a.setAttribute("href", "#");
            img.setAttribute("src", "./images/back.png");
            img.setAttribute("data-id", i);
            img.setAttribute("id", i);
            a.appendChild(img)
            game_board.appendChild(a)
            display_images.push(imageArray[i]);
        }
        
        shuffleCards();
    }

    // Shuffling the cards  
    function shuffleCards (){

        display_images.sort(()=> 0.5-Math.random());

    }

    //Comparing the two selected cards
    function matchCheck () {
        let  imgs=document.querySelectorAll("img");
        let firstImage = imgId[0];
        let secondImage = imgId[1];
        c = c+ 2;
        if (ImgClicked[0] === ImgClicked[1] && firstImage !== secondImage) {
            setTimeout(() => {
                $(document.getElementById(firstImage)).attr('src', ImgClicked[0]).slideUp(500);
                $(document.getElementById(secondImage)).attr('src', ImgClicked[1]).slideUp(500);
                match = match + 1;
            if (match == display_images.length / 2) {
                match = 0;
                ScoreCalculator();
            }
              }, 1000);
            
        } else {
            $(document.getElementById(firstImage)).attr('src', ImgClicked[0]).fadeOut(300, function () {
                $(document.getElementById(firstImage)).attr('src', "./images/back.png").fadeIn(500)
            });
            $(document.getElementById(secondImage)).attr('src', ImgClicked[1]).fadeOut(300, function () {
                $(document.getElementById(secondImage)).attr('src', "./images/back.png").fadeIn(500)
            })
        }
        ImgClicked = [];
        imgId = [];
     }
    

    // Creating cards and displaying
    function displayBoard (game_board,imageArray){
       
        createGameBoard(game_board,imageArray);
        imgs=document.querySelectorAll("img");
        imgs.forEach(function (img) {
        img.addEventListener("click",flipImage)})
    

    }

    //Calculate  score
    function ScoreCalculator() {
    currentScore = ((num_cards / c) * 100).toFixed(2);
    c = 0;
    $('#current').val(currentScore);
    if(highScore==0){

        highScore=currentScore;

    } else if (currentScore >=highScore) {

        highScore = currentScore;

    }

    document.cookie = "high_score="+highScore;
    document.getElementById('high_score').style.display = "block";
    document.getElementById('high_score').innerHTML = "High Score: " + highScore + "%";
    document.getElementById('current').style.display = "block";
    document.getElementById('current').innerHTML = "Correct: " + currentScore + "%";

    }

    displayBoard(game_board,imageArray);
   
});

//save player name and number of cards in the session cookie
function setCookie (player_name,num_cards) {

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

    if(player_name!=undefined){

        document.getElementById('player').innerHTML = "Player : "+player_name;
    }
    if(num_cards==undefined){

        return 48;
    }
    else{

        return num_cards;
    }


};

 const getHighScore = () => {

    var cookie=document.cookie;
    let cookieValue = {};
    cookie.split(';').forEach(function(item) {

        let [key,value] = item.split('=');
        cookieValue[key.trim()] = value;
    })

    highScore=cookieValue['high_score'] ;

    if(highScore==undefined){

        return 0;
    }
    else{

        return highScore;
    }
};










 