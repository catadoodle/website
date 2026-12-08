const levels = ["check", "goms", "crongs", "goms", "crongs", "text", "text", "text", "text", "text", "mcdongle", "mctext", "mctext", "mctext", "mctext", "mctext", "yaoi", "yaoi-success", "mctext", "mctext", "mctext", "buh", "mctext", "mctext", "mctext", "end", "fail-match", "fail-hub"]
const texts = ["Hmm", "You're either a really good guesser... or a gom...", "But I can't be sure yet.", "Here: I'll give you a quest ONLY A GOM would be able to complete.", "Go give this tiramisu to Mr. McDongle.  If you successfully do this, he'll give you your next task to prove your gomhood.", "", "Hey, you got it right-- I'm the McDongle.", "I have a secret to tell you.", "This tiramisu isn't actually for me--", "I'm trying to set somebody up on a date-- I need your help though.", "If you make a successful match, I'll be even more sure that you are a gom.", "Well, I'm pretty convinced of your gomhood.", "But I have ONE f inal test for you:", "Let's go to the Buh-- but you have to order the gommiest meal EVER!-- Something you've never had before... wink wink...  TO PROVE YOUR GOMHOOD ONCE AND FOR ALL!!!!", "WOW!!!", "You must really be a gom!!", "I suppose I can let you into the website now,"]
const mcdialogue = ["WHEHEHRUEHURHEHRIEHHEHUHDUEHUHWUHUEHUHUHUWHUE *Foams at the mouth*", "I wish I were a man... but at least I gom crong every time.", "Bees live inside me.", "Meow Meow I wish I wasn't gay."]
const mcdeadalogue = ["UEHUWHEUHUTHRUHEUEHUSH *bites you*", "heh heh... I wish I was a man... but at least you are CRONGED", "ded", "Lol thatnks for the tiramisu I'm not him tho"]
const foods_name = ["blue macking cheese", "picol", "pizza with olive", "ranchero breakfast", "surger bparrow", ""]
let text_count = 0;
let mcdongle = "start";
let photos = [];
let selected = [];
let selected_pos = [];
let current_photo;
let question;
let hint = false;
let frames;
let text_going;
let guys = [];
let yaois = [];
let enj;
let room;
let exr;
let dia;
let font;
let foods = [];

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
  guys[0] = await loadImage("squil.png");
  guys[1] = await loadImage("grape.png");
  guys[2] = await loadImage("mcdongle_small.png");
  guys[3] = await loadImage("prince.png");
  room = await loadImage("room.png");
  for (let i = 0; i < 4; i++) {
    yaois.push(await loadImage("yaoi" + i +(".png")));
  }
  font = await loadFont("font.ttf");
  enj = await loadImage("enj.png");
  exr = await loadImage("exr.png");
  dia = await loadImage("dialogue.png");
  current_photo = random(photos);

  foods[0] = await loadImage("blue-macking.jpg");
  foods[1] = await loadImage("picol.jpg");
  foods[2] = await loadImage("pizzawolives.jpg");
  foods[3] = await loadImage("ranch.jpg");
  foods[4] = await loadImage("surger-bparrow.jpg");
  foods[5] = createImage(100, 100);

  question = 0;
  
}

function draw() {
  
  textFont(font)
  textSize(30)
  noSmooth()
  //noLoop()
  background("white");
  if (levels[question] == "goms" || levels[question] == "crongs") {
    push()
    textAlign(CENTER, CENTER);
    textSize(20);
    fill("magenta");
    text("confirm", 500, 545);
    textAlign(LEFT, CENTER);
    text("Click all the squares that contain " + levels[question], 50, 50);
    pop()
    if (hint == true) {
      if (levels[question] == "crongs") {
        push()
        textSize(16);
        text("Remember to consider ALL crongs.  HINT: Phantom goms...", 50, 73);
        pop()
      } else if (levels[question] == "goms") {
        push()
        textSize(16);
        text("HINT: Gooms do not count as goms.", 50, 73);
        pop()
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
  if (levels[question] == "text") {
      background("black")
      show_text(texts[text_count], 50, 200);
    }
  if (levels[question] == "mctext") {
      background("black")
      image(guys[2], 10, 10, 500, 500)
      image(dia, 0, 400, 600, 200)
      show_text(texts[text_count], 20, 410, 500, 180);
    }
    if (levels[question] == "fail-match") {
      background("black")
      image(guys[2], 10, 10, 500, 500)
      image(dia, 0, 400, 600, 200)
      show_text("ooooh.... they didn't get along so well... you must not be a gom after all.  That's awkward... you should go now...", 20, 420, 500, 180);
    }
  if (levels[question] == "fail-hub") {
      background("black")
      image(guys[2], 10, 10, 500, 500)
      image(dia, 0, 400, 600, 200)
      show_text("ooooh.... That's awkward... I'm SURE you've been invited to one of those before... Since you're definetly not a gom, you should go now...", 20, 420, 500, 180);
    }
  if (levels[question] == "yaoi") {
    image(enj, 0, 0, 600, 600);
    image(dia, 0, 400, 600, 200)
    for (let i = 0; i < 4; i++) {
        image(yaois[i], 140*(i)+15, 450, 130, 130)
      }
    push()
    textSize(25);
    show_text("Look at this lonely soul, how about you try to make his little life count a little more by picking a match for him.", 20, 20)
    pop()
  }
  if (levels[question] == "buh") {
    show_text("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaaaaaaaaaaaa", -1000, -1000);
    console.log(text_going)
    push()
    fill("black")
    rect(135, 40, 340, 550);
    noStroke();
    pop()
    push()
      fill("yellow")
      noStroke();
      textSize(20)
      text("Hub kiosk #real", 140, 45)
    pop()
    for (x = 0; x < 2; x++) {
        for (y = 0; y < 3; y++) {
          image(foods[x+(y*2)], 160+x*150, 85+y*170, 140, 140)
          push()
          fill("yellow")
          noStroke();
          textSize(14)
          text(foods_name[x+(y*2)], 160+x*150, 225+y*170)
          pop()
        }
      }
  }
  if (levels[question] == "yaoi-success") {
    image(exr, 0, 0, 600, 600);
    image(dia, 0, 400, 600, 200)
    show_text("Hey-- Its a great match!", 50, 410)
    

  }
  if (levels[question] == "mcdongle") {
      background("black")
      if (mcdongle == "start") {
        image(room, 0, 0, 600, 600)
        for (let i = 0; i < 4; i++) {
        image(guys[i], 100*(i+1)+10, 175, 100, 100)
        }
      } else if (mcdongle[0] == "die") {
        image(guys[mcdongle[1]], 100, 100, 400, 400)
        push()
        image(dia, 0, 400, 600, 200)
        pop()
        show_text(mcdeadalogue[mcdongle[1]], 50, 410)
        text("REFRESH TO TRY AGAIN", 300, 450)
      } else {
        image(guys[mcdongle], 100, 100, 400, 400)
        push()
        image(dia, 0, 400, 600, 200)
        pop()
        show_text(mcdialogue[mcdongle], 50, 410)
        push()
        textAlign(LEFT, TOP)
        text("[]Give tiramisu", 300, 520)
        text("[]Go BACK", 300, 550)
        pop()
      }
    }

  if (levels[question] == "end") {
     window.location.href = "goms-ONLY.html";
  }
}

function mousePressed() {
  if (levels[question] == "yaoi" && text_going == false) {
    for (let i = 0; i < 4; i++) {
      if (dist(mouseX, mouseY, 140*(i)+15+70, 450+70) < 40) {
        if (i == 0) {
          question += 1;
          text_going = true;
          frames = 0;

        } else {
          question = levels.indexOf("fail-match");
          frames = 0;
        }
      }
    }
  }
  if (levels[question] == "mcdongle") {
    if (mcdongle == "start") {
    for (let i = 0; i < 4; i++) {
      if (dist(mouseX, mouseY, 100*(i+1)+60, 175+50) < 40) {
        mcdongle = i;
        
        }
      }
    } else {
      if (dist(mouseX, mouseY, 300+10, 520+10) < 10) {
        if (mcdongle == 2) {
          question += 1;
          frames = 0;
        } else {
          mcdongle = ["die", mcdongle];
          frames = 0;
        }

      }
      if (dist(mouseX, mouseY, 300+10, 550+10) < 10) {
        mcdongle = "start";
        frames = 0;
      }
    }
  }
  if ((levels[question] == "text" || levels[question] == "mctext" || levels[question] == "yaoi-success") && text_going == false) {
    text_count += 1;
    question += 1;
    
    frames = 0;
    if (text_count == 13) {
      console.log("13")
      text_going = true;
    }
  }
  if (levels[question] == "buh" && text_going == false) {
    console.log("printing")
    for (x = 0; x < 2; x++) {
        for (y = 0; y < 3; y++) {
          if (dist(mouseX, mouseY, 230+x*150, 155+y*170) < 55) {
            console.log((x+(y*2)))
            if ((x+(y*2)) == 3) {
              console.log("question plus 1")
              question += 1;
              frames = 0;
            } else {
              question = levels.indexOf("fail-hub");
              frames = 0;
              console.log("question change")
            }
          }
        }
      }
    }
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
        if (levels[question] == "text") {
          frames = 0;
        }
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

function show_text(text_source, posx, posy) {
  fill("white");
  textAlign(LEFT, TOP)
  text_going = true; //MAKE SURE TO UNCOMMENT LATER
  let this_line = text_source.split("");
  let current_text = "";
  if (frames < this_line.length) {
    for (let characters = 0; characters < frames; characters += 1) {
      current_text += this_line[characters];
    }
  } else {
    text(text_source, posx, posy, 500, 400);
    text_going = false;
  }
  text(current_text, posx, posy, 500, 400);
  frames += 0.5;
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
