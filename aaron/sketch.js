
let scenes = [];
let scene_number = 0;
let scene_contents_file;
let frames = 0;
let lines = 0;
let can_release = true;
let text_going = false;
let override_text = false;
let overridden_text = "";
let can_click = true;
let source = "";
let scene_maker = [];
let scene_intermediate = false;
let background_maker;
let number;
let intermediate = 1;
let is_dragging = false;
let pressing_button = true;
let hovering_button = false;
let gibbs_rap;
let tveit_rap;
let goms;
let myst;
let aaron;
let flip = 0;
let direction = 1

const c = "rgb(31 105 255)";

async function setup() {
  pos = 0;
  background_maker = 0;
  y_pos = 0;
  scene_number = 0;
  createCanvas(500, 500);
  scene_contents_file = await loadJSON("scene_contents.json");
  tveit_rap = await loadSound("Aaron tveit.m4a");
  gibbs_rap = await loadSound("Gibsb.m4a");
  goms = await loadSound("Gons.m4a");
  myst = await loadSound("Myst.m4a")
  aaron = await loadImage("aaron.png");
  /////////////////////////////////
  // LOADING SCENES
  /////////////////////////////////
  for (let i = 0; i < 88; i++) {
    scenes = await scenes.slice();
    //await print("//////////////////////////");
    //await print(i);
    //await print(scenes[0]);
    scenes = await scenes.slice();
    //await print(scenes);

    //make sure to change max when I add more scenes

    number = scene_contents_file.scene_names[i];
    ///////////////////////////////
    // LOADING CHOICE SCENES
    /////////////////////////////////
    if (scene_contents_file.scene_types[i] == "choice") {
      scene_maker = [];
      print(scene_maker);
      source = number + "_options";
      for (index of scene_contents_file[source]) {
        scene_maker = scene_maker.slice();
        scene_maker.push(
          await new button(
            index[0],
            index[1],
            index[2],
            index[3],
            index[4],
            index[5]
          )
        );
      }
      source = number + "_bg";
      let bg_maker = await loadImage(scene_contents_file[source]);
      scenes[i] = await new choice_scene(
        scene_contents_file[number][0],
        scene_maker,
        bg_maker,
        scene_contents_file[number][1]
      );
    }
    scenes = await scenes.slice();
  }
}

function draw() {
  if (scenes[scene_number].constructor.name == "choice_scene") {
    background("black");
    image(scenes[scene_number].bg, 0, 0, 500, 500)
    noStroke();
    show_text(scenes[scene_number].string, 100, scenes[scene_number].pos);
    for (buttons of scenes[scene_number].buttons) {
      buttons.show();
      buttons.show_text();
    }

    
  }
  if (scenes[scene_number] == "game") {
    
    noStroke();
    if (breath == 0) {
      background("black")
      
    }
    
    if (dist(mouseX, mouseY, 250, 250) < 50) {
      if (mouseIsPressed == true) {
        if (breath < 200) {
          breath += .8;
          fill("blue")
          circle(250, 250, 100+(breath/2))
          push()
          textAlign(CENTER, CENTER)
          text("inhale", 250, 100)
          pop()
        }
        else if (breath >= 200 && breath < 400) {
          breath += 1;
          background("black")
          fill("blue")
          circle(250, 250, 200)
          push()
          textAlign(CENTER, CENTER)
          text("hold", 250, 100)
          pop()
          fill(c)
          circle(250, 250, 100)
        }
        else if (breath > 400 && breath < 600) {
          breath += .6;
          background("black")
          fill("blue")
          circle(250, 250, 300-((breath-200)/2))
          push()
          textAlign(CENTER, CENTER)
          text("exhale", 250, 100)
          pop()
          fill(c)
          circle(250, 250, 100)
        } 
        else if (breath > 600 && breath < 800) {
          breath += 1;
          background("black")
          push()
          fill("blue")
          textAlign(CENTER, CENTER)
          text("hold", 250, 100)
          pop()
          fill(c)
          circle(250, 250, 100)
        }
        else if (breath > 800 && breath < 1000) {
          breathings += 1;
          breath = 0;
        }
        if (breathings == 3) {
          scene_number += 1;
        }
      } else {
        breath = 0;
        breathings = 0;
      }
    }
    show_text("Your friends won't let you leave looking so pale.  Mo hands you their phone, which has on it some kind of breathing exercise.", 100, 10);
    fill(c)
    circle(250, 250, 100)
  }
  if (mouseIsPressed == true && is_dragging && pressing_button == false && scenes[scene_number].constructor.name == "interactive_scene") {
    if (text_going == false) {
      if (scenes[scene_number].constructor.name == "interactive_scene") {
        pos =
          prev_pos +
          map(prevmouse - mouseX, 0, width, 0, scenes[scene_number].bg.width);
        y_pos =
          prev_y_pos +
          map(
            prevmouse_y - mouseY,
            0,
            height,
            0,
            scenes[scene_number].bg.height
          );
      }
    }
  }
  if (scene_number == 82) {
    push()
    imageMode(CENTER)
    angleMode(DEGREES)
    translate(width/2, height/2)
    rotate(flip)
    image(aaron, 0, 0)
    pop()
    flip +=1
    if (flip > 360) {
      flip = 0
    }
  } else if (scene_number == 83) {
    push()
    print("hi")
    
    imageMode(CENTER)
    angleMode(DEGREES)
    translate(width/2, height/2)
    rotate(flip)
    image(aaron, 0, 0)
    pop()
    flip += direction
    if (flip > 45) {
      direction = -2;
    }
    else if (flip < -45) {
      direction = 2;
    }
  }
}

function mouseDragged() {
  is_dragging = true;
  
}

function mousePressed() {
  if (can_click == true) {
    if (text_going == true) {
      text_going = false;
      frames = 10000;
    } else if (text_going == false) {
      if (scenes[scene_number].constructor.name == "interactive_scene" && pressing_button == false) {
        
        let i_can_log = true;
        for (button of scenes[scene_number].buttons) {
          if (dist(mouseX, mouseY, button.x_pos, button.y_pos) < button.radius / 2 ||
        (scene_intermediate == true &&
          dist(mouseX, mouseY, button.inter_x_pos, button.y_pos) < button.radius / 2)
      ) {
        i_can_log = false;
        }
        }
          if (i_can_log == true) {
            prevmouse = mouseX;
            prevmouse_y = mouseY;
            can_release = true;
            prev_pos = pos;
            prev_y_pos = y_pos;
          }
      }
      if (scenes[scene_number].constructor.name == "text_scene") {
        can_click = false;
        scene_number += 1;
        can_release = false;
        frames = 0;
        lines = 0;
        if (scenes[scene_number].constructor.name == "interactive_scene") {
          pos = 0;
          y_pos = 0;
          prev_pos = 0;
          prev_y_pos = 0;
          can_click = true;
        }
      } else if (scenes[scene_number].constructor.name == "image_scene") {
        if (scene_number == 25) {
          scene_number = 8;
        } else {
          scene_number += 1;
        }
        can_release = false;
        frames = 0;
        lines = 0;
        if (scenes[scene_number].constructor.name == "interactive_scene") {
          pos = 0;
          y_pos = 0;
          prev_pos = 0;
          prev_y_pos = 0;
          can_click = true;
        }
      }
    }
  }
}

function mouseReleased() {
  if (pressing_button == true) {
      pressing_button = false;
    }
  is_dragging = false;
  can_click = true;
  if (text_going == false) {
    if (
      scenes[scene_number].constructor.name == "image_scene" &&
      can_release == true
    ) {
    }
  }
}

class button {
  constructor(x, y, button_text, type, link, radius) {
    this.x = x;
    this.y = y;
    this.x_pos = x;
    this.inter_x_pos = x;
    this.y_pos = y;
    this.radius = radius;
    this.text = button_text;
    this.type = type;
    this.link = link;
    this.can_click = true;
    this.poop = 0;
  }

  show() {
    if (is_dragging == false) {
      if (scenes[scene_number].constructor.name == "interactive_scene") {
        if (scenes[scene_number].type == "pan") {
          let s = 300 / scenes[scene_number].bg.height;
          this.poop = scenes[scene_number].bg.width * s;
          this.x_pos = 100 + (this.x - pos) * s;
          if (scene_intermediate == true) {
            this.inter_x_pos =
              intermediate * this.poop + 100 + (this.x - pos) * s;
          }
        } else if (scenes[scene_number].type == "vert") {
          this.y_pos =
            this.y -
            y_pos +
            (scenes[scene_number].bg.height - scenes[scene_number].bg.width) /
              2;
        }
      }
      noFill();
      noStroke();
      if (
        dist(mouseX, mouseY, this.x_pos, this.y_pos) < this.radius / 2 ||
        (scene_intermediate == true &&
          dist(mouseX, mouseY, this.inter_x_pos, this.y_pos) < this.radius / 2)
      ) {
        if (mouseX < 100 || mouseX > 400 || mouseY < 100 || mouseY > 400) {
          if (scenes[scene_number].constructor.name == "choice_scene") {
            if (this.type == "link") {
            
          }
          if (this.type == "text") {
            push();
            fill("black");
            rect(mouseX + 10, mouseY - 30, 20, 20);
            fill(c);
            textAlign(CENTER, CENTER);
            text("*", mouseX + 10, mouseY - 30, 20, 20);
            pop();
          }

          if (mouseIsPressed == true && this.can_click == true) {
            this.pressed();
            //this.can_click = false;
          }
          }
        } else {
          if (this.type == "text") {
            push();
            fill("black");
            rect(mouseX + 10, mouseY - 30, 20, 20);
            fill(c);
            textAlign(CENTER, CENTER);
            text("*", mouseX + 10, mouseY - 30, 20, 20);
            pop();
          }

          if (mouseIsPressed == true && this.can_click == true) {
            this.pressed();
            //this.can_click = false;
          }
        }
      } else {
        this.can_click = true;
        hovering_button = false;
      }
      //for testing
     // fill(c);
       //circle(this.x_pos, this.y_pos, this.radius);
      if (scene_intermediate == true) {
      // circle(this.inter_x_pos, this.y_pos, this.radius);
      }
      //////////////////////
    }
 }
  show_text() {
    fill(c);
    push();
    //textSize(18);
    textAlign(CENTER, CENTER);
    text(this.text, this.x, this.y);
    pop();
  }
  pressed() {
    if (pressing_button == false) {
      pressing_button = true;
    }
    if (text_going == false) {
      if (can_click == true) {
        //can_click = false;
        if (this.type == "text") {
          frames = 0;
          lines = 0;
          override_text = true;
          overridden_text = this.text;
        }
        if (this.type == "link") {
          override_text = false;
          scene_number = this.link;
          
          frames = 0;
          lines = 0;
          can_release = false;
          can_click = true;
          if (scene_number == 60) {
            gibbs_rap.play()
    } else if (scene_number == 61) {
            tveit_rap.play()
            gibbs_rap.pause()
    } else if (scene_number == 62) {
            tveit_rap.pause()
    } else if (scene_number == 82) {
            myst.play()       
    } else if (scene_number == 83) {
            goms.play()
    } else if (scene_number == 84) {
            goms.pause();
            myst.pause();
          }
        }
      }
    }
  }
}

class choice_scene {
  constructor(string, buttons, bg, pos, song) {
    this.string = string;
    this.buttons = buttons;
    this.bg = bg;
    this.pos = pos
  }
}


function show_text(text_source, posx, posy) {
  fill(c);
  text_going = true; //MAKE SURE TO UNCOMMENT LATER
  let this_line = text_source.split("");
  let current_text = "";
  if (frames < this_line.length) {
    for (let characters = 0; characters < frames; characters += 1) {
      current_text += this_line[characters];
    }
  } else {
    text(text_source, posx, posy, 300, 400);
    text_going = false;
  }
  text(current_text, posx, posy, 300, 400);
  frames += 0.5;
}
