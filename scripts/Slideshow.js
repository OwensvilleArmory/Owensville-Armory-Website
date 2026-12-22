const SlideQuery = document.querySelector('.Image');
        
const ImgArray = [
  //"https://owensvillearmory.com/Featured_Products/Featured_Products/TX22_Flyer.png",        //Waiting for stock
  //"https://owensvillearmory.com/Featured_Products/Radical_AR-15_B5.png",        //Waiting for stock
  //"https://owensvillearmory.com/Featured_Products/Featured_Products/GForce_Blade.png",        //Waiting for stock
  "https://owensvillearmory.com/Featured_Products/Ruger_LCP_Max_250th.png",
  "https://owensvillearmory.com/Featured_Products/Shadow_Systems_CR920_Elite.png",
  "https://owensvillearmory.com/Featured_Products/Ruger_RXM_Threaded_Blk.png",
  //"https://owensvillearmory.com/Featured_Products/GLFA_AR-10.png",                // Waiting for stock
  "https://owensvillearmory.com/Featured_Products/Pioneer_Arms_Hellpup_Pro.png",
  //"https://owensvillearmory.com/Featured_Products/Ruger_Harrier_A2.png",        //Removed until restock
  "https://owensvillearmory.com/Featured_Products/Henry_H1_Classic.png",
  //"https://owensvillearmory.com/Featured_Products/Taurus_GX2.png",        //remove
  //"https://owensvillearmory.com/Featured_Products/Taurus_1911.png",
  //"https://owensvillearmory.com/Featured_Products/Diamondback_DBX57.png",
  //"https://owensvillearmory.com/Featured_Products/MAC_5.png",
  //"https://owensvillearmory.com/Featured_Products/Howa_M1500_Stakler_CF.png",
  //"https://owensvillearmory.com/Featured_Products/Desert_Eagle_L5.png",
]

let iMax = ImgArray.length-1;//To prevent iMax from indexing to 1 instead of 0
let DiMax = ImgArray.length;//Default iMax, used for LeftIndex
const DelayTime = 8000;//3000
let i = 0;

let pauseSlideshow = 0;

//Sets the initial index to 0 to prevent default image from appearing 
let currentSlide = document.getElementsByClassName("Image");
SlideQuery.src=ImgArray[i];
setAutoIndex();

function setAutoIndex() {
        if (pauseSlideshow != 0) {return;}
            autoIndex = window.setTimeout(function autoIndexSlides() {
              if (i == iMax) {i = 0} else {i = i+1;}
              let currentSlide = document.getElementsByClassName("Image");
              SlideQuery.src=ImgArray[i];
            },DelayTime);
            reautoIndex = window.setTimeout(setAutoIndex,DelayTime);
}

function cancelAutoindex() {
    clearTimeout(autoIndex);
    clearTimeout(reautoIndex);
    setAutoIndex();
}

 function LeftIndex() {
    if (i == 0) {i = DiMax}
    i = i-1;
    clearTimeout(autoIndex);
    let currentSlide = document.getElementsByClassName("Image");
    SlideQuery.src=ImgArray[i];
 }
          
 function RightIndex() {
  if (i == iMax) {i = 0} else {i = i+1;}
  cancelAutoindex();
  let currentSlide = document.getElementsByClassName("Image");
  SlideQuery.src=ImgArray[i];
  }
