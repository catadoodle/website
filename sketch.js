const levels = ["check", "goms", "crongs", "goms", "crongs", "end"]
let photos = [];
let selected = [];
let selected_pos = [];
let current_photo;
let question;
let hint = false;

async function setup() {
  let cnv = createCanvas(600, 600);
  let x = (windowWidth - width) / 2;
  let y = (windowHeight - height) / 2;
  cnv.position(x, y);
  let squares = [];
  //living room
  squares = [];
  for (i = 0; i < 16; i++) {
    squares.push(await loadImage("game-assets/gom0/" + i + ".jpg"))
  }
  photos.push(new photo(squares, [0, 1, 4, 5, 8, 10], [15, 11, 10, 9, 6, 8, 7, 5, 4]))
  ///////////////
  //sunroom left
  squares = [];
  for (i = 0; i < 16; i++) {
    squares.push(await loadImage("game-assets/gom0/gom1/" + i + ".jpg"))
  }
  photos.push(new photo(squares, [6, 9, 10, 13, 14, 0, 1, 4, 5, 3, 7], [4, 5, 8, 9]))
  ////////////////////////
  //sunroom right
  squares = [];
  for (i = 0; i < 16; i++) {
    squares.push(await loadImage("game-assets/gom0/gom2/" + i + ".jpg"))
  }
  photos.push(new photo(squares, [0, 1, 2, 4, 5, 6, 8, 9, 10, 13], [4, 5, 6, 8, 9, 10, 12, 13, 14]))
  ///////////////
  //bathroom door
  squares = [];
  for (i = 0; i < 16; i++) {
    squares.push(await loadImage("game-assets/gom0/gom3/" + i + ".jpg"))
  }
  photos.push(new photo(squares, [0, 1, 4, 5], []))
  ////////////////////////
  //toll living
  squares = [];
  for (i = 0; i < 16; i++) {
    squares.push(await loadImage("game-assets/gom0/gom4/" + i + ".jpg"))
  }
  photos.push(new photo(squares, [4, 5, 6, 8, 9, 10], [4, 5, 6, 7, 8, 9, 10, 11, 14]))
  ////////////////////////
  current_photo = random(photos);
  question = 0;
}

function draw() {
  //noLoop()
  background("white");
  if (levels[question] == "goms" || levels[question] == "crongs") {
    textAlign(CENTER, CENTER);
    textSize(20);
    fill("magenta");
    text("confirm", 500, 545);
    textAlign(LEFT, CENTER);
    text("Click all the squares that contain " + levels[question], 50, 50);
    if (hint == true) {
      if (levels[question] == "crongs") {
        textSize(16);
        text("Remember to consider ALL crongs.  HINT: Phantom goms...", 50, 73);
      } else if (levels[question] == "goms") {
        textSize(16);
        text("HINT: Gooms do not count as goms.", 50, 73);
      }
    }
      for (x = 0; x < 4; x++) {
        for (y = 0; y < 4; y++) {
          image(current_photo.photos[x+(y*4)], 100+x*100, 100+y*100, 95, 95)
        }
      }
    for (selection of selected_pos) {
      push()
      noFill()
      strokeWeight(4);
      stroke("magenta")
      rect(selection[0], selection[1], 95)
      pop()
    }
  }
  if (levels[question] == "check") {
    textAlign(LEFT, CENTER);
    textSize(20);
    fill("magenta");
    text("I am a gom", 260, 300);
    push();
    noFill();
    stroke("magenta");
    strokeWeight(5)
    rect(210, 285, 30, 30)
    pop();
  }
  if (levels[question] == "end") {
     window.location.href = "goms-ONLY.html";
  }
}

function mousePressed() {
  if (levels[question] == "goms" || levels[question] == "crongs") {
    if (dist(mouseX, mouseY, 500, 545) < 30) {
      let sorted_selected = selected.sort()
      let sorted_correct;
      if (levels[question] == "goms") {
        sorted_correct = current_photo.goms.sort()
      } else if (levels[question] == "crongs") {
        sorted_correct = current_photo.crongs.sort()
      }
      print(sorted_selected)
      print(sorted_correct)
      if (sorted_selected.join(',') == sorted_correct.join(',')) {
        print("corrent")
        hint = false;
        question += 1
        photos.splice(photos.indexOf(current_photo), 1);
        print(photos)
        current_photo = random(photos)
        selected.length = 0
        selected_pos.length = 0
        //do something
      } else{
        print("cowrong")
        hint = true;
        selected.length = 0
        selected_pos.length = 0
    }
  }
    for (x = 0; x < 4; x++) {
        for (y = 0; y < 4; y++) {
          let my_number = (x+(y*4))
          //ifmouse is here get index of image check if he is gom
          if (mouseX > 100+x*100 && mouseX < 195+x*100 && mouseY > 100+y*100 && mouseY < 195+y*100) {
            if (selected.includes(my_number)) {
                selected_pos.splice((selected.indexOf(my_number)), 1);
                selected.splice((selected.indexOf(my_number)), 1);
            } else {
              selected.push(my_number);
              selected_pos.push([100+x*100, 100+y*100])
            }
            
          }
        }
      }
  }
  if (levels[question] == "check") {
    if (dist(mouseX, mouseY, 225, 300) < 20) {
      question += 1;
    }
}
}

class photo {
  constructor(photos, crongs, goms) {
    this.photos = photos;
    this.goms = goms;
    this.crongs = crongs;
  }
}

//for ending
//  window.location.href = "https://p5js.org";
