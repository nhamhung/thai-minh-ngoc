// Festival illustration on a 640 × 560 drawing grid.
function drawScene(canvas) {
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  const ink = "#203533", cream = "#fff9e9", coral = "#f26645";
  const gold = "#ffbc45", jade = "#238778", mint = "#a4dbc7";
  function paint(shape, fill, width) {
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(shape);
    }
    if (width) {
      ctx.strokeStyle = ink;
      ctx.lineWidth = width;
      ctx.stroke(shape);
    }
  }
  function path(d, fill, width = 3) {
    paint(new Path2D(d), fill, width);
  }
  function oval(x,y,rx,ry,fill,width=0,angle=0) {
    const shape = new Path2D();
    shape.ellipse(x,y,rx,ry,angle,0,Math.PI*2);
    paint(shape,fill,width);
  }
  function box(x,y,w,h,fill,r=3,width=3) {
    const shape = new Path2D();
    shape.roundRect(x,y,w,h,r);
    paint(shape,fill,width);
  }
  function at(x,y,scale,angle,draw) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.scale(scale,scale);
    draw();
    ctx.restore();
  }
  function sparkle(x,y,size) {
    at(x,y,size,0,()=>path("M0 -18 Q2 -2 13 0 Q2 2 0 18 Q-2 2 -13 0 Q-2 -2 0 -18Z",gold,2));
  }
  function lantern(x,y,size,color) {
    at(x,y,size,0,()=>{
      path("M0 0 V25",null);
      box(-12,20,24,10,ink);
      oval(0,61,42,37,color,4);
      oval(0,61,25,37,null,2);
      oval(0,61,9,37,null,2);
      oval(-27,47,4,9,cream,0,.55);
      box(-12,96,24,8,ink);
      box(-4,105,8,9,gold);
      path("M-4 115 L-8 147 L8 147 L4 115Z",coral);
    });
  }
  function flower(x,y,size) {
    at(x,y,size,.2,()=>{
      for(let i=0;i<5;i++) {
        ctx.rotate(Math.PI*2/5);
        oval(0,-9,7,10,gold,1.8);
      }
      oval(0,0,5,5,coral,2);
    });
  }

  oval(326,276,239,228,"#d3ede1");
  oval(431,156,103,103,gold);
  for (const x of [155,425]) {
    at(x,x===155?105:102,.85,0,()=>{
      path("M-54 0 Q-51 -15 -32 -13 C-28 -46 14 -44 18 -20 Q38 -27 42 -9 Q57 -10 59 0Z",cream,2.6);
    });
  }
  ctx.setLineDash([6,8]);
  path("M88 338 C-40 208 209 -8 345 64 S642 194 574 384 S255 576 166 489",null,2);
  ctx.setLineDash([]);
  oval(320,475,237,21,mint);
  path("M63 469 H557 M583 469 H599 M106 488 H195 M407 491 H525 M284 506 H392",null,2.5);
  sparkle(79,152,1.1);
  sparkle(566,171,1.4);
  sparkle(605,328,.8);
  sparkle(203,510,.8);
  sparkle(300,44,.85);
  at(320,290,1,-.045,()=>{
    box(-167,-89,15,268,gold);
    box(151,-89,15,268,gold);
    box(-160,-73,316,186,"#ffe9bc",0);
    box(-148,-63,292,161,"#ffda96",0,0);
    box(-163,72,326,105,jade,6,4);
    for(let x=-144;x<150;x+=24) path("M"+x+" 85 v89",null,1.6);
    box(-175,64,350,19,gold,5,4);
    box(-99,98,198,59,cream,5);
    ctx.fillStyle=ink;
    ctx.font="bold 29px Georgia";
    ctx.textAlign="center";
    ctx.fillText("VIỆT NAM",0,138);
    flower(-126,127,.86);
    flower(126,127,.86);
    // Stacks of handmade conical hats and ceramic vases.
    for(let y=57;y>=29;y-=14) {
      at(-44,y,1,0,()=>{
        path("M-62 0 L0 -38 L62 0 Q0 15 -62 0Z",cream);
        path("M-52 -4 Q0 8 52 -4 M0 -36 L-28 0 M0 -36 L28 0",null,1.4);
      });
    }
    for(const [x,scale,color] of [[48,.88,jade],[100,.64,coral]]) {
      at(x,63,scale,0,()=>{
        path("M-20 0 Q-56 -50 -14 -70 L-18 -95 H18 L14 -70 Q56 -50 20 0Z",color);
        box(-21,-97,42,9,cream);
        flower(0,-36,1);
      });
    }
    lantern(-138,-65,.68,coral);
    lantern(133,-65,.59,gold);
    lantern(205,-78,1.04,coral);
    lantern(-202,-78,.93,jade);
    // Striped folding canopy.
    for(let i=0;i<9;i++) {
      const top=-162+i*36, base=-216+i*48;
      const color=i%2?cream:coral;
      path("M"+top+" -151 h36 L"+(base+48)+" -78 h-48Z",color,2.5);
      at(base,-78,1,0,()=>path("M0 0 H48 V10 C48 42 0 42 0 10Z",color,3));
    }
    box(-165,-161,330,13,ink);
    box(-104,-189,208,48,cream,8,4);
    ctx.fillStyle=ink;
    ctx.font="bold 22px Georgia";
    ctx.fillText("Toucher Arts",0,-157);
    flower(-84,-165,.65);
    flower(84,-165,.65);
    at(-191,148,1,0,()=>{
      for(let i=0;i<7;i++){
        const x=(i-3)*14,y=-67-(i%3)*17;
        path("M0 0 Q"+x+" -34 "+x+" "+y,null,2);
        oval(x,-46,9,20,jade,2,x>0?.75:-.75);
        flower(x,y,.86);
      }
      path("M-40 -33 H40 L30 31 H-30Z",gold,4);
      for(let i=-20;i<=20;i+=10) path("M"+i+" -30 v58",null,1.4);
      box(-45,-37,90,11,coral);
      box(-37,1,74,8,cream);
    });
  });
}
