const skySwitch = document.getElementById('toggleSwitch_sky');
const groundSwitch = document.getElementById('toggleSwitch_ground');
const selftouchSwitch = document.getElementById('toggleSwitch_self_touch');
const gong_touchSwitch = document.getElementById('toggleSwitch_gong_touch');
const stealSwitch = document.getElementById('toggleSwitch_steal');
const gong_twiceSwitch = document.getElementById('toggleSwitch_gong_twice');
const moonSwitch = document.getElementById('toggleSwitch_moon');
const fishSwitch = document.getElementById('toggleSwitch_fish');
const diuSwitch = document.getElementById('toggleSwitch_diu');

const open_switch1 = document.getElementById('open1');
const close_switch1 = document.getElementById('close1');
const pong_switch1 = document.getElementById('pong1');
const up_switch1 = document.getElementById('up1');
const gong_switch1 = document.getElementById('gong1');
const gong_list_1 = document.getElementById('gong_list_1');

const open_switch2 = document.getElementById('open2');
const close_switch2 = document.getElementById('close2');
const pong_switch2 = document.getElementById('pong2');
const up_switch2 = document.getElementById('up2');
const gong_switch2 = document.getElementById('gong2');
const gong_list_2 = document.getElementById('gong_list_2');

const open_switch3 = document.getElementById('open3');
const close_switch3 = document.getElementById('close3');
const pong_switch3 = document.getElementById('pong3');
const up_switch3 = document.getElementById('up3');
const gong_switch3 = document.getElementById('gong3');
const gong_list_3 = document.getElementById('gong_list_3');

const open_switch4 = document.getElementById('open4');
const close_switch4 = document.getElementById('close4');
const pong_switch4 = document.getElementById('pong4');
const up_switch4 = document.getElementById('up4');
const gong_switch4 = document.getElementById('gong4');
const gong_list_4 = document.getElementById('gong_list_4');

var eye_1 = document.getElementById('eye1');
const eye_2 = document.getElementById('eye2');

var firstValue = document.getElementById('first');
var secondValue = document.getElementById('second');
var thirdValue = document.getElementById('third');
var gong1Value = document.getElementById('gong_list_1');

var fourthValue = document.getElementById('fourth');
var fifthValue = document.getElementById('fifth');
var sixthValue = document.getElementById('sixth');
var gong2Value = document.getElementById('gong_list_2');

var seventhValue = document.getElementById('seventh');
var eighthValue = document.getElementById('eighth');
var ninethValue = document.getElementById('nineth');
var gong3Value = document.getElementById('gong_list_3');

var tenthValue = document.getElementById('tenth');
var eleventhValue = document.getElementById('eleventh');
var twelvethValue = document.getElementById('twelveth');
var gong4Value = document.getElementById('gong_list_4');

const flower_1 = document.getElementById('flower1');
const flower_2 = document.getElementById('flower2');
const flower_3 = document.getElementById('flower3');
const flower_4 = document.getElementById('flower4');

const flower_one = document.getElementById('flower_one');
const flower_two = document.getElementById('flower_two');
const flower_three = document.getElementById('flower_three');
const flower_four = document.getElementById('flower_four');

const circle = document.getElementById('circle');
const pos = document.getElementById('pos');

function toggleValue(activeSwitch) {
  switch (activeSwitch) {
    case 'sky':
      groundSwitch.checked = false; // Uncheck ground switch
      selftouchSwitch.checked = false;
      gong_touchSwitch.checked = false;
      stealSwitch.checked = false;
      gong_twiceSwitch.checked = false;
      moonSwitch.checked = false;
      fishSwitch.checked = false;
      break;

    case 'ground':
      skySwitch.checked = false; // Uncheck sky switch
      selftouchSwitch.checked = false;
      gong_touchSwitch.checked = false;
      stealSwitch.checked = false;
      gong_twiceSwitch.checked = false;
      moonSwitch.checked = false;
      fishSwitch.checked = false;
      break;

    case 'self-touch':
      skySwitch.checked = false; // Uncheck sky switch
      groundSwitch.checked = false;
      gong_touchSwitch.checked = false;
      stealSwitch.checked = false;
      gong_twiceSwitch.checked = false;
      fishSwitch.checked = false;
      break;

    case 'gong-touch':
      skySwitch.checked = false; // Uncheck sky switch
      groundSwitch.checked = false;
      selftouchSwitch.checked = false;
      stealSwitch.checked = false;
      gong_twiceSwitch.checked = false;
      fishSwitch.checked = false;
      break;

    case 'steal':
      skySwitch.checked = false; // Uncheck sky switch
      groundSwitch.checked = false;
      selftouchSwitch.checked = false;
      gong_touchSwitch.checked = false;
      gong_twiceSwitch.checked = false;
      moonSwitch.checked = false;
      fishSwitch.checked = false;
      break;

    case 'gong-twice':
      skySwitch.checked = false; // Uncheck sky switch
      groundSwitch.checked = false;
      selftouchSwitch.checked = false;
      gong_touchSwitch.checked = false;
      stealSwitch.checked = false;
      fishSwitch.checked = false;
      break;

    case 'moon':
      skySwitch.checked = false; // Uncheck sky switch
      groundSwitch.checked = false;
      stealSwitch.checked = false;
      fishSwitch.checked = false;
      break;

    case 'fish':
      skySwitch.checked = false; // Uncheck sky switch
      groundSwitch.checked = false;
      selftouchSwitch.checked = false;
      gong_touchSwitch.checked = false;
      gong_twiceSwitch.checked = false;
      moonSwitch.checked = false;
      stealSwitch.checked = false;
      break;

    case 'open1':
      close_switch1.checked = false; // Uncheck sky switch
      break;

    case 'close1':
      open_switch1.checked = false; // Uncheck sky switch
      break;

    case 'up1':
      pong_switch1.checked = false;
      gong_switch1.checked = false;
      break;

    case 'pong1':
      up_switch1.checked = false;
      gong_switch1.checked = false;
      break;

    case 'gong1':
      up_switch1.checked = false;
      pong_switch1.checked = false;
      if (!gong_switch1.checked) {
        gong_list_1.style.opacity = '0';
      } else {
        gong_list_1.style.opacity = '0.5';
      }
      break;

    case 'open2':
      close_switch2.checked = false; // Uncheck sky switch
      break;

    case 'close2':
      open_switch2.checked = false; // Uncheck sky switch
      break;

    case 'up2':
      pong_switch2.checked = false;
      gong_switch2.checked = false;
      break;

    case 'pong2':
      up_switch2.checked = false;
      gong_switch2.checked = false;
      break;

    case 'gong2':
      up_switch2.checked = false;
      pong_switch2.checked = false;
      if (!gong_switch2.checked) {
        gong_list_2.style.opacity = '0';
      } else {
        gong_list_2.style.opacity = '0.5';
      }
      break;

    case 'open3':
      close_switch3.checked = false; // Uncheck sky switch
      break;

    case 'close3':
      open_switch3.checked = false; // Uncheck sky switch
      break;

    case 'up3':
      pong_switch3.checked = false;
      gong_switch3.checked = false;
      break;

    case 'pong3':
      up_switch3.checked = false;
      gong_switch3.checked = false;
      break;

    case 'gong3':
      up_switch3.checked = false;
      pong_switch3.checked = false;
      if (!gong_switch3.checked) {
        gong_list_3.style.opacity = '0';
      } else {
        gong_list_3.style.opacity = '0.5';
      }
      break;

    case 'open4':
      close_switch4.checked = false; // Uncheck sky switch
      break;

    case 'close4':
      open_switch4.checked = false; // Uncheck sky switch
      break;

    case 'up4':
      pong_switch4.checked = false;
      gong_switch4.checked = false;
      break;

    case 'pong4':
      up_switch4.checked = false;
      gong_switch4.checked = false;
      break;

    case 'gong4':
      up_switch4.checked = false;
      pong_switch4.checked = false;
      if (!gong_switch4.checked) {
        gong_list_4.style.opacity = '0';
      } else {
        gong_list_4.style.opacity = '0.5';
      }
      break;

    default: break;
  }
}

document.getElementById('first').addEventListener('change', function() {
  var firstValue = this.value;


  if (pong_switch1.checked && pong_switch1) {
    secondValue.value = this.value;
    thirdValue.value = this.value;
  }

  if(!gong_switch1.checked) {
    gong1Value.value = 'Empty';
  }

  if (gong_switch1.checked && gong_switch1) {
    secondValue.value = this.value;
    thirdValue.value = this.value;
    gong1Value.value = this.value;
  }


  if (up_switch1 && up_switch1.checked) {
    switch (firstValue) {
      case '1':
        secondValue.value = '2';
        thirdValue.value = '3';
        break;

      case '2':
        secondValue.value = '3';
        thirdValue.value = '4';
        break;

      case '3':
        secondValue.value = '4';
        thirdValue.value = '5';
        break;

      case '4':
        secondValue.value = '5';
        thirdValue.value = '6';
        break;

      case '5':
        secondValue.value = '6';
        thirdValue.value = '7';
        break;

      case '6':
        secondValue.value = '7';
        thirdValue.value = '8';
        break;

      case '7':
        secondValue.value = '8';
        thirdValue.value = '9';
        break;

      case '11':
        secondValue.value = '12';
        thirdValue.value = '13';
        break;

      case '12':
        secondValue.value = '13';
        thirdValue.value = '14';
        break;

      case '13':
        secondValue.value = '14';
        thirdValue.value = '15';
        break;

      case '14':
        secondValue.value = '15';
        thirdValue.value = '16';
        break;

      case '15':
        secondValue.value = '16';
        thirdValue.value = '17';
        break;

      case '16':
        secondValue.value = '17';
        thirdValue.value = '18';
        break;

      case '17':
        secondValue.value = '18';
        thirdValue.value = '19';
        break;

      case '21':
        secondValue.value = '22';
        thirdValue.value = '23';
        break;

      case '22':
        secondValue.value = '23';
        thirdValue.value = '24';
        break;

      case '23':
        secondValue.value = '24';
        thirdValue.value = '25';
        break;

      case '24':
        secondValue.value = '25';
        thirdValue.value = '26';
        break;

      case '25':
        secondValue.value = '26';
        thirdValue.value = '27';
        break;

      case '26':
        secondValue.value = '27';
        thirdValue.value = '28';
        break;

      case '27':
        secondValue.value = '28';
        thirdValue.value = '29';
        break;

      default:
        secondValue.value = 'Empty';
        thirdValue.value = 'Empty';
        break;
    }
  }
});

document.getElementById('fourth').addEventListener('change', function() {
  var fourthValue = this.value;

  if (pong_switch2.checked && pong_switch2) {
    fifthValue.value = this.value;
    sixthValue.value = this.value;
  }

  if(!gong_switch2.checked) {
    gong2Value.value = 'Empty';
  }

  if (gong_switch2.checked && gong_switch2) {
    fifthValue.value = this.value;
    sixthValue.value = this.value;
    gong2Value.value = this.value;
  }

  if (up_switch2 && up_switch2.checked) {
    switch (fourthValue) {
      case '1':
        fifthValue.value = '2';
        sixthValue.value = '3';
        break;

      case '2':
        fifthValue.value = '3';
        sixthValue.value = '4';
        break;

      case '3':
        fifthValue.value = '4';
        sixthValue.value = '5';
        break;

      case '4':
        fifthValue.value = '5';
        sixthValue.value = '6';
        break;

      case '5':
        fifthValue.value = '6';
        sixthValue.value = '7';
        break;

      case '6':
        fifthValue.value = '7';
        sixthValue.value = '8';
        break;

      case '7':
        fifthValue.value = '8';
        sixthValue.value = '9';
        break;

      case '11':
        fifthValue.value = '12';
        sixthValue.value = '13';
        break;

      case '12':
        fifthValue.value = '13';
        sixthValue.value = '14';
        break;

      case '13':
        fifthValue.value = '14';
        sixthValue.value = '15';
        break;

      case '14':
        fifthValue.value = '15';
        sixthValue.value = '16';
        break;

      case '15':
        fifthValue.value = '16';
        sixthValue.value = '17';
        break;

      case '16':
        fifthValue.value = '17';
        sixthValue.value = '18';
        break;

      case '17':
        fifthValue.value = '18';
        sixthValue.value = '19';
        break;

      case '21':
        fifthValue.value = '22';
        sixthValue.value = '23';
        break;

      case '22':
        fifthValue.value = '23';
        sixthValue.value = '24';
        break;

      case '23':
        fifthValue.value = '24';
        sixthValue.value = '25';
        break;

      case '24':
        fifthValue.value = '25';
        sixthValue.value = '26';
        break;

      case '25':
        fifthValue.value = '26';
        sixthValue.value = '27';
        break;

      case '26':
        fifthValue.value = '27';
        sixthValue.value = '28';
        break;

      case '27':
        fifthValue.value = '28';
        sixthValue.value = '29';
        break;

      default:
        fifthValue.value = 'Empty';
        sixthValue.value = 'Empty';
        break;
    }
  }
});

document.getElementById('seventh').addEventListener('change', function() {
  var seventhValue = this.value;

  if (pong_switch3.checked && pong_switch3) {
    eighthValue.value = this.value;
    ninethValue.value = this.value;
  }

  if(!gong_switch3.checked) {
    gong3Value.value = 'Empty';
  }

  if (gong_switch3.checked && gong_switch3) {
    eighthValue.value = this.value;
    ninethValue.value = this.value;
    gong3Value.value = this.value;
  }

  if (up_switch3 && up_switch3.checked) {
    switch (seventhValue) {
      case '1':
        eighthValue.value = '2';
        ninethValue.value = '3';
        break;

      case '2':
        eighthValue.value = '3';
        ninethValue.value = '4';
        break;

      case '3':
        eighthValue.value = '4';
        ninethValue.value = '5';
        break;

      case '4':
        eighthValue.value = '5';
        ninethValue.value = '6';
        break;

      case '5':
        eighthValue.value = '6';
        ninethValue.value = '7';
        break;

      case '6':
        eighthValue.value = '7';
        ninethValue.value = '8';
        break;

      case '7':
        eighthValue.value = '8';
        ninethValue.value = '9';
        break;

      case '11':
        eighthValue.value = '12';
        ninethValue.value = '13';
        break;

      case '12':
        eighthValue.value = '13';
        ninethValue.value = '14';
        break;

      case '13':
        eighthValue.value = '14';
        ninethValue.value = '15';
        break;

      case '14':
        eighthValue.value = '15';
        ninethValue.value = '16';
        break;

      case '15':
        eighthValue.value = '16';
        ninethValue.value = '17';
        break;

      case '16':
        eighthValue.value = '17';
        ninethValue.value = '18';
        break;

      case '17':
        eighthValue.value = '18';
        ninethValue.value = '19';
        break;

      case '21':
        eighthValue.value = '22';
        ninethValue.value = '23';
        break;

      case '22':
        eighthValue.value = '23';
        ninethValue.value = '24';
        break;

      case '23':
        eighthValue.value = '24';
        ninethValue.value = '25';
        break;

      case '24':
        eighthValue.value = '25';
        ninethValue.value = '26';
        break;

      case '25':
        eighthValue.value = '26';
        ninethValue.value = '27';
        break;

      case '26':
        eighthValue.value = '27';
        ninethValue.value = '28';
        break;

      case '27':
        eighthValue.value = '28';
        ninethValue.value = '29';
        break;

      default:
        eighthValue.value = 'Empty';
        ninethValue.value = 'Empty';
        break;
    }
  }
});

document.getElementById('tenth').addEventListener('change', function() {
  var tenthValue = this.value;

  if (pong_switch4.checked && pong_switch4) {
    eleventhValue.value = this.value;
    twelvethValue.value = this.value;
  }

  if(!gong_switch4.checked) {
    gong4Value.value = 'Empty';
  }

  if (gong_switch4.checked && gong_switch4) {
    eleventhValue.value = this.value;
    twelvethValue.value = this.value;
    gong4Value.value = this.value;
  }

  if (up_switch4 && up_switch4.checked) {
    switch (tenthValue) {
      case '1':
        eleventhValue.value = '2';
        twelvethValue.value = '3';
        break;

      case '2':
        eleventhValue.value = '3';
        twelvethValue.value = '4';
        break;

      case '3':
        eleventhValue.value = '4';
        twelvethValue.value = '5';
        break;

      case '4':
        eleventhValue.value = '5';
        twelvethValue.value = '6';
        break;

      case '5':
        eleventhValue.value = '6';
        twelvethValue.value = '7';
        break;

      case '6':
        eleventhValue.value = '7';
        twelvethValue.value = '8';
        break;

      case '7':
        eleventhValue.value = '8';
        twelvethValue.value = '9';
        break;

      case '11':
        eleventhValue.value = '12';
        twelvethValue.value = '13';
        break;

      case '12':
        eleventhValue.value = '13';
        twelvethValue.value = '14';
        break;

      case '13':
        eleventhValue.value = '14';
        twelvethValue.value = '15';
        break;

      case '14':
        eleventhValue.value = '15';
        twelvethValue.value = '16';
        break;

      case '15':
        eleventhValue.value = '16';
        twelvethValue.value = '17';
        break;

      case '16':
        eleventhValue.value = '17';
        twelvethValue.value = '18';
        break;

      case '17':
        eleventhValue.value = '18';
        twelvethValue.value = '19';
        break;

      case '21':
        eleventhValue.value = '22';
        twelvethValue.value = '23';
        break;

      case '22':
        eleventhValue.value = '23';
        twelvethValue.value = '24';
        break;

      case '23':
        eleventhValue.value = '24';
        twelvethValue.value = '25';
        break;

      case '24':
        eleventhValue.value = '25';
        twelvethValue.value = '26';
        break;

      case '25':
        eleventhValue.value = '26';
        twelvethValue.value = '27';
        break;

      case '26':
        eleventhValue.value = '27';
        twelvethValue.value = '28';
        break;

      case '27':
        eleventhValue.value = '28';
        twelvethValue.value = '29';
        break;

      default:
        eleventhValue.value = 'Empty';
        twelvethValue.value = 'Empty';
        break;
    }
  }
});

document.getElementById('eye1').addEventListener('change', function() {
  var eye1Value = this.value;
  var eye2Value = document.getElementById('eye2');
  eye2Value.value = this.value;
});

function verify(){
  if (firstValue.value === 'Empty' || fourthValue.value === 'Empty' || seventhValue.value === 'Empty' || tenthValue.value === 'Empty' || eye_1.value === 'Empty' ||
    (!open_switch1.checked && !close_switch1.checked) || (!open_switch2.checked && !close_switch2.checked) || (!open_switch3.checked && !close_switch3.checked) || (!open_switch4.checked && !close_switch4.checked)) {
    alert ('Please fill in all the information')
  }
  else {
    counting()
  }
}

function counting(){
  var count = 0;
  let result = '';
  //天糊, 地糊
  if (skySwitch.checked) {
    count += 10;
    result += "天糊十番\n";
  } else if (groundSwitch.checked) {
    count += 10;
    result += "地糊十番\n";
  }

  //自摸, 槓上自摸, 搶槓, 槓上槓自摸
  if (selftouchSwitch.checked){
    count += 1;
    result += "自摸一番\n";
  } else if(gong_touchSwitch.checked){
    count += 1;
    result += "槓上自摸一番\n"
  } else if(stealSwitch.checked) {
    count += 1;
    result += "搶槓一番\n";
  } else if (gong_twiceSwitch.checked){
    count += 5;
    result += "槓上槓自摸五番\n";
  }

  //海底撈月, 河底撈魚
  if (moonSwitch.checked){
    count += 1;
    result += "海底撈月一番\n";
  } else if(fishSwitch.checked) {
    count += 1;
    result += "河底撈魚一番\n";
  }

  //花糊, 一台花, 無花, 孖花, 正花
  if (flower_1.checked && flower_2.checked && flower_3.checked && flower_4.checked &&
    flower_one.checked && flower_two.checked && flower_three.checked && flower_four.checked){
    count += 8;
    result += "花糊八番\n";
  } else if ((flower_1.checked && flower_2.checked && flower_3.checked && flower_4.checked) ||
    (flower_one.checked && flower_two.checked && flower_three.checked && flower_four.checked)) {
    count += 2;
    result += "一台花兩番\n";
  } else if (!flower_1.checked && !flower_2.checked && !flower_3.checked && !flower_4.checked &&
    !flower_one.checked && !flower_two.checked && !flower_three.checked && !flower_four.checked) {
    count += 1;
    result += "無花一番\n";
  } else if(pos.value === "31"){
    if (flower_one.checked && flower_1.checked){
      count += 2;
      result += "孖一兩番\n";
    } else if (flower_one.checked || flower_1.checked){
      count += 1;
      result += "正花一番\n";
    }
  } else if (pos.value === "32"){
    if (flower_two.checked && flower_2.checked){
      count += 2;
      result += "孖二兩番\n";
    } else if (flower_two.checked || flower_2.checked){
      count += 1;
      result += "正花一番\n";
    }
  } else if (pos.value === "33"){
    if (flower_three.checked && flower_3.checked){
      count += 2;
      result += "孖三兩番\n";
    } else if (flower_three.checked && flower_3.checked){
      count += 1;
      result += "正花一番\n";
    }
  } else if (pos.value === "34"){
    if (flower_four.checked && flower_4.checked){
      count += 2;
      result += "孖四兩番\n";
    } else if (flower_four.checked || flower_4.checked){
      count += 1;
      result += "正花一番\n";
    }
  }

  if (eye_1.value === "2" || eye_1.value === "5" || eye_1.value === "8" ||
    eye_1.value === "12" || eye_1.value === "15" || eye_1.value === "18" ||
    eye_1.value === "22" || eye_1.value === "25" || eye_1.value === "28"){ //將眼
    count += 1;
    result += "將眼一番\n";
  }

  //平糊
  if (up_switch1.checked && up_switch2.checked && up_switch3.checked && up_switch4.checked){
    count += 1;
    result += "平糊一番\n";
  }

  //十八羅漢
  if (gong_switch1.checked && gong_switch2.checked && gong_switch3.checked && gong_switch4.checked){
    count += 12;
    result += "十八羅漢十二番\n";
  }

  var central_num_three = 0;
  var board_num_three = 0;
  var rich_num_three = 0;
  var fan_CRB_eye = 0;


  if (secondValue.value === "35" || fifthValue.value === "35" || eighthValue.value === "35" || eleventhValue.value === "35"){
    central_num_three = 1;
  }
  if (secondValue.value === "36" || fifthValue.value === "36" || eighthValue.value === "36" || eleventhValue.value === "36"){
    rich_num_three = 1;
  }
  if (secondValue.value === "37" || fifthValue.value === "37" || eighthValue.value === "37" || eleventhValue.value === "37"){
    board_num_three = 1;
  }

  if (eye_1.value === "35" || eye_1.value === "36" || eye_1.value === "37"){
    fan_CRB_eye = 1;
  }

  //大三元, 小三元, 紅中, 發財, 白板
  if (board_num_three === 1 && central_num_three === 1 && rich_num_three === 1){
    count += 8;
    result += "大三元八番\n";
  } else if (central_num_three + board_num_three + rich_num_three === 2 && fan_CRB_eye === 1
     ){
    count += 5;
    result += "小三元五番\n";
  } else {
    if (board_num_three === 1){
    count += 1;
    result += "白板一番\n";
  } if (rich_num_three === 1){
    count += 1;
    result += "發財一番\n";
  } if (central_num_three === 1){
    count += 1;
    result += "紅中一番\n";
    }
  }

  var east_num_three = 0;
  var south_num_three = 0;
  var west_num_three = 0;
  var north_num_three = 0;

  if (secondValue.value === "31" || fifthValue.value === "31" || eighthValue.value === "31" || eleventhValue.value === "31"){
    east_num_three = 1;
  }
  if (secondValue.value === "32" || fifthValue.value === "32" || eighthValue.value === "32" || eleventhValue.value === "32"){
    south_num_three = 1;
  }
  if (secondValue.value === "33" || fifthValue.value === "33" || eighthValue.value === "33" || eleventhValue.value === "33"){
    west_num_three = 1;
  }
  if (secondValue.value === "34" || fifthValue.value === "34" || eighthValue.value === "34" || eleventhValue.value === "34"){
    north_num_three = 1;
  }

  var fan_NEWS_eys = 0;
  var flag_word = 0;

  if (eye_1.value === "31" || eye_1.value === "34" || eye_1.value === "32" || eye_1.value === "33"){
    fan_NEWS_eys = 1;
  }

  //字一色
  if (east_num_three + north_num_three + south_num_three + west_num_three + central_num_three +
    board_num_three + rich_num_three +
    fan_NEWS_eys + fan_CRB_eye === 5){
    count += 10;
    result += "字一色十番\n";
    flag_word = 1;
  }

  //大四喜, 小四喜, 風位
  var big_four_flag = 0, small_four_flag = 0;
  if (east_num_three === 1 && south_num_three === 1 && west_num_three === 1 && north_num_three === 1){
    count += 15;
    result += "大四喜十五番\n";
    big_four_flag = 1;
  } else if (east_num_three + north_num_three + south_num_three + west_num_three === 3 && fan_NEWS_eys === 1){
    count += 10;
    result += "小四喜十番\n";
    small_four_flag = 1;
  }
  if (big_four_flag === 0 && small_four_flag === 0){
    if (east_num_three === 1){
      if (pos.value === "31" && circle.value === "31"){
        count += 2;
        result += "雙番東兩番\n";
      } else if (pos.value === "31" ){
        count += 1;
        result += "東位一番\n";
      } else if (circle.value === "31" ){
        count += 1;
        result += "東風一番\n";
      }
    } else if (south_num_three === 1){
      if (pos.value === "32" && circle.value === "32"){
        count += 2;
        result += "雙番南兩番\n";
      } else if (pos.value === "32" ){
        count += 1;
        result += "南位一番\n";
      } else if (circle.value === "32" ){
        count += 1;
        result += "南風一番\n";
      }
    } else if (west_num_three === 1){
      if (pos.value === "33" && circle.value === "33"){
        count += 2;
        result += "雙番西兩番\n";
      } else if (pos.value === "33" ){
        count += 1;
        result += "西位一番\n";
      } else if (circle.value === "33" ){
        count += 1;
        result += "西風一番\n";
      }
    } else if (north_num_three === 1){
      if (pos.value === "34" && circle.value === "34"){
        count += 2;
        result += "雙番北兩番\n";
      } else if (pos.value === "34" ){
        count += 1;
        result += "北位一番\n";
      } else if (circle.value === "34" ){
        count += 1;
        result += "北風一番\n";
      }
    }
  }

  //對對碰
  if (!up_switch1.checked && !up_switch2.checked && !up_switch3.checked && !up_switch4.checked && flag_word === 0){
    count += 3;
    result += "對對碰三番\n";
  }

  //不求人, 門前清
  if (close_switch1.checked && close_switch2.checked && close_switch3.checked && close_switch4.checked && selftouchSwitch.checked){
    count += 3;
    result += "不求人三番\n";
  } else if (close_switch1.checked && close_switch2.checked && close_switch3.checked && close_switch4.checked) {
    count += 1;
    result += "門前清一番\n";
  }

  //全求人
  if (open_switch1.checked && open_switch2.checked && open_switch3.checked && open_switch4.checked) {
    if (fishSwitch.checked || (!moonSwitch.checked && !selftouchSwitch.checked && !gong_twiceSwitch.checked && !gong_touchSwitch.checked && !stealSwitch.checked)){
      count += 2;
      result += "全求人兩番\n"
    }
  }

  //清一色
  if ((Number(secondValue.value) >= 1 && Number(secondValue.value) <= 9 &&  Number(fifthValue.value) >= 1 && Number(fifthValue.value) <= 9 &&
    Number(eighthValue.value) >= 1 && Number(eighthValue.value) <= 9 && Number(eleventhValue.value) >= 1 && Number(eleventhValue.value) <= 9
    && Number(eye_1.value) >= 1 && Number(eye_1.value) <= 9) ||
    (Number(secondValue.value) >= 11 &&Number(secondValue.value) <= 19 && Number(fifthValue.value) >= 11 && Number(fifthValue.value) <= 19 &&
      Number(eighthValue.value) >= 11 && Number(eighthValue.value) <= 19 && Number(eleventhValue.value) >= 11 && Number(eleventhValue.value) <= 19
    && Number(eye_1.value) >= 11 && Number(eye_1.value) <= 19) ||
    (Number(secondValue.value) >= 21 && Number(secondValue.value) <= 29 && Number(fifthValue.value) >= 21 && Number(fifthValue.value) <= 29 &&
      Number(eighthValue.value) >= 21 && Number(eighthValue.value) <= 29 && Number(eleventhValue.value) >= 21 && Number(eleventhValue.value) <= 29
      && Number(eye_1.value) >= 21 && Number(eye_1.value) <= 29) ){
    count += 7;
    result += "清一色七番\n";
  }

  //清么九
  if ((secondValue.value === "1" || secondValue.value === "9" || secondValue.value === "11" || secondValue.value === "19" || secondValue.value === "21" || secondValue.value === "29") &&
    (fifthValue.value === "1" || fifthValue.value === "9" || fifthValue.value === "11" || fifthValue.value === "19" || fifthValue.value === "21" || fifthValue.value === "29") &&
    (eleventhValue.value === "1" || eleventhValue.value === "9" || eleventhValue.value === "11" || eleventhValue.value === "19" || eleventhValue.value === "21" || eleventhValue.value === "29") &&
    (eye_1.value === "1" || eye_1.value === "9" || eye_1.value === "11" || eye_1.value === "19" || eye_1.value === "21" || eye_1.value === "29" )){
    count += 18;
    result += "清么九十八番\n";
  }

  var mang_number = 0 ;
  var tong_number = 0;
  var sok_number = 0;
  var NEWS_number = 0;
  var CRB_number = 0;

  if (Number(secondValue.value) >= 1 && Number(secondValue.value) <= 9){
    mang_number = 1;
  } else if (Number(secondValue.value) >= 11 && Number(secondValue.value) <= 19){
    tong_number = 1;
  } else if (Number(secondValue.value) >= 21 && Number(secondValue.value) <= 29){
    sok_number = 1;
  } else if (Number(secondValue.value) >= 31 && Number(secondValue.value) <= 34){
    NEWS_number = 1;
  } else {
    CRB_number = 1;
  }

  if (Number(fifthValue.value) >= 1 && Number(fifthValue.value) <= 9){
    mang_number = 1;
  } else if (Number(fifthValue.value) >= 11 && Number(fifthValue.value) <= 19){
    tong_number = 1;
  } else if (Number(fifthValue.value) >= 21 && Number(fifthValue.value) <= 29){
    sok_number = 1;
  } else if (Number(fifthValue.value) >= 31 && Number(fifthValue.value) <= 34){
    NEWS_number = 1;
  } else {
    CRB_number = 1;
  }

  if (Number(eighthValue.value) >= 1 && Number(eighthValue.value) <= 9){
    mang_number = 1;
  } else if (Number(eighthValue.value) >= 11 && Number(eighthValue.value) <= 19){
    tong_number = 1;
  } else if (Number(eighthValue.value) >= 21 && Number(eighthValue.value) <= 29){
    sok_number = 1;
  } else if (Number(eighthValue.value) >= 31 && Number(eighthValue.value) <= 34){
    NEWS_number = 1;
  } else {
    CRB_number = 1;
  }

  if (Number(eleventhValue.value) >= 1 && Number(eleventhValue.value) <= 9){
    mang_number = 1;
  } else if (Number(eleventhValue.value) >= 11 && Number(eleventhValue.value) <= 19){
    tong_number = 1;
  } else if (Number(eleventhValue.value) >= 21 && Number(eleventhValue.value) <= 29){
    sok_number = 1;
  } else if (Number(eleventhValue.value) >= 31 && Number(eleventhValue.value) <= 34){
    NEWS_number = 1;
  } else {
    CRB_number = 1;
  }

  if (Number(eye_1.value) >= 1 && Number(eye_1.value) <= 9){
    mang_number = 1;
  } else if (Number(eye_1.value) >= 11 && Number(eye_1.value) <= 19){
    tong_number = 1;
  } else if (Number(eye_1.value) >= 21 && Number(eye_1.value) <= 29){
    sok_number = 1;
  } else if (Number(eye_1.value) >= 31 && Number(eye_1.value) <= 34){
    NEWS_number = 1;
  } else {
    CRB_number = 1;
  }

  //五門齊
  if ((mang_number+tong_number+sok_number+NEWS_number+CRB_number) === 5) {
    count += 1;
    result += "五門齊一番\n";
  }

  //缺一門
  if ((mang_number+tong_number+sok_number) === 2 && (NEWS_number+CRB_number) === 0){
    count += 1;
    result += "缺一門一番\n";
  }

  var fan_number = 0;
  if ((NEWS_number+CRB_number) === 2 || NEWS_number === 1 || CRB_number === 1){
    fan_number = 1;
  }

  //混一色
  if ((mang_number+tong_number+sok_number) === 1 && fan_number === 1){
    count += 3;
    result += "混一色三番\n";
  }

  var mang_one_up_flag = 0, mang_seven_up_flag = 0, tong_one_up_flag = 0, tong_seven_up_flag = 0, sok_one_up_flag = 0, sok_seven_up_flag = 0;
  var mang_one_pong_flag = 0, mang_seven_pong_flag = 0, tong_one_pong_flag = 0, tong_seven_pong_flag = 0, sok_one_pong_flag = 0, sok_seven_pong_flag = 0;
  var non_one_nine_flag = 0;

  if (up_switch1.checked){
    switch (firstValue.value){
      case "1":
        mang_one_up_flag = 1;
        break;
      case "7":
        mang_seven_up_flag = 1;
        break;
      case "11":
        tong_one_up_flag = 1;
        break;
      case "17":
        tong_seven_up_flag = 1;
        break;
      case "21":
        sok_one_up_flag = 1;
        break;
      case "27":
        sok_seven_up_flag = 1;
        break;
      default:
        if (Number(firstValue.value) < 31 ){
          non_one_nine_flag = 1;
        }
        break;
    }
  } else if (pong_switch1.checked || gong_switch1.checked){
    switch (firstValue.value){
      case "1":
        mang_one_pong_flag = 1;
        break;
      case "9":
        mang_seven_pong_flag = 1;
        break;
      case "11":
        tong_one_pong_flag = 1;
        break;
      case "19":
        tong_seven_pong_flag = 1;
        break;
      case "21":
        sok_one_pong_flag = 1;
        break;
      case "29":
        sok_seven_pong_flag = 1;
        break;
      default:
        if (Number(firstValue.value) < 31 ){
          non_one_nine_flag = 1;
        }
        break;
    }
  }

  if (up_switch2.checked){
    switch (fourthValue.value){
      case "1":
        mang_one_up_flag = 1;
        break;
      case "7":
        mang_seven_up_flag = 1;
        break;
      case "11":
        tong_one_up_flag = 1;
        break;
      case "17":
        tong_seven_up_flag = 1;
        break;
      case "21":
        sok_one_up_flag = 1;
        break;
      case "27":
        sok_seven_up_flag = 1;
        break;
      default:
        if (Number(fourthValue.value) < 31 ){
          non_one_nine_flag = 1;
        }
        break;
    }
  } else if (pong_switch2.checked || gong_switch2.checked){
    switch (fourthValue.value){
      case "1":
        mang_one_pong_flag = 1;
        break;
      case "9":
        mang_seven_pong_flag = 1;
        break;
      case "11":
        tong_one_pong_flag = 1;
        break;
      case "19":
        tong_seven_pong_flag = 1;
        break;
      case "21":
        sok_one_pong_flag = 1;
        break;
      case "29":
        sok_seven_pong_flag = 1;
        break;
      default:
        if (Number(fourthValue.value) < 31 ){
          non_one_nine_flag = 1;
        }
        break;
    }
  }

  if (up_switch3.checked){
    switch (seventhValue.value){
      case "1":
        mang_one_up_flag = 1;
        break;
      case "7":
        mang_seven_up_flag = 1;
        break;
      case "11":
        tong_one_up_flag = 1;
        break;
      case "17":
        tong_seven_up_flag = 1;
        break;
      case "21":
        sok_one_up_flag = 1;
        break;
      case "27":
        sok_seven_up_flag = 1;
        break;
      default:
        if (Number(seventhValue.value) < 31 ){
          non_one_nine_flag = 1;
        }
        break;
    }
  } else if (pong_switch3.checked || gong_switch3.checked){
    switch (seventhValue.value){
      case "1":
        mang_one_pong_flag = 1;
        break;
      case "9":
        mang_seven_pong_flag = 1;
        break;
      case "11":
        tong_one_pong_flag = 1;
        break;
      case "19":
        tong_seven_pong_flag = 1;
        break;
      case "21":
        sok_one_pong_flag = 1;
        break;
      case "29":
        sok_seven_pong_flag = 1;
        break;
      default:
        if (Number(seventhValue.value) < 31 ){
          non_one_nine_flag = 1;
        }
        break;
    }
  }

  if (up_switch4.checked){
    switch (tenthValue.value){
      case "1":
        mang_one_up_flag = 1;
        break;
      case "7":
        mang_seven_up_flag = 1;
        break;
      case "11":
        tong_one_up_flag = 1;
        break;
      case "17":
        tong_seven_up_flag = 1;
        break;
      case "21":
        sok_one_up_flag = 1;
        break;
      case "27":
        sok_seven_up_flag = 1;
        break;
      default:
        if (Number(tenthValue.value) < 31 ){
          non_one_nine_flag = 1;
        }
        break;
    }
  } else if (pong_switch4.checked || gong_switch4.checked){
    switch (tenthValue.value){
      case "1":
        mang_one_pong_flag = 1;
        break;
      case "9":
        mang_seven_pong_flag = 1;
        break;
      case "11":
        tong_one_pong_flag = 1;
        break;
      case "19":
        tong_seven_pong_flag = 1;
        break;
      case "21":
        sok_one_pong_flag = 1;
        break;
      case "29":
        sok_seven_pong_flag = 1;
        break;
      default:
        if (Number(tenthValue.value) < 31 ){
          non_one_nine_flag = 1;
        }
        break;
    }
  }

  //老少碰
  if ((mang_one_pong_flag + mang_seven_pong_flag) === 2 || (tong_one_pong_flag + tong_seven_pong_flag) === 2 ||
    (sok_one_pong_flag + sok_seven_pong_flag) === 2){
    count += 1;
    result += "老少碰一番\n";
  }

  //老少
  if ((mang_one_up_flag + mang_seven_up_flag) === 2 || (tong_one_up_flag + tong_seven_up_flag) === 2 || (sok_one_up_flag + sok_seven_up_flag) === 2){
    count += 1;
    result += "老少一番\n";
  }

  var eye_not_one_or_nine_flag = 0;
  if (eye_1.value === "1" || eye_1.value === "9" || eye_1.value === "11" || eye_1.value === "19" ||
    eye_1.value === "21" || eye_1.value === "29" || (Number(eye_1.value) >= 31 && Number(eye_1.value) <= 37)){
    eye_not_one_or_nine_flag = 0;
  } else {
    eye_not_one_or_nine_flag = 1;
  }

  //斷么九
  if ((mang_one_pong_flag+mang_seven_pong_flag+mang_one_up_flag+mang_seven_up_flag+
    tong_one_pong_flag+tong_seven_pong_flag+tong_one_up_flag+tong_seven_up_flag+
    sok_one_pong_flag+sok_seven_pong_flag+sok_one_up_flag+sok_seven_up_flag) === 0 &&
    fan_number === 0 && eye_not_one_or_nine_flag === 1){
    count += 1;
    result += "斷么九一番\n";
  }

  //清帶么, 混帶么
  if ((mang_one_pong_flag+mang_seven_pong_flag+mang_one_up_flag+mang_seven_up_flag+
    tong_one_pong_flag+tong_seven_pong_flag+tong_one_up_flag+tong_seven_up_flag+
    sok_one_pong_flag+sok_seven_pong_flag+sok_one_up_flag+sok_seven_up_flag) >= 1 &&
    eye_not_one_or_nine_flag === 0 && non_one_nine_flag === 0){
    if (fan_number === 0){
      count += 5;
      result += "清帶么五番\n";
    } else {
      count += 3;
      result += "混帶么三番\n";
    }
  }

  const arr_base =[-3,-2,-1,0];

  if (up_switch1.checked){
    arr_base[0] = Number(firstValue.value);
  }
  if (up_switch2.checked){
    arr_base[1] = Number(fourthValue.value);
  }
  if (up_switch3.checked){
    arr_base[2] = Number(seventhValue.value);
  }
  if (up_switch4.checked){
    arr_base[3] = Number(tenthValue.value);
  }

  for (i = 0 ; i < 4; i++){
    var min = i;
    for (j = i+1;j<4;j++){
      if (arr_base[min] >= arr_base[j]){
        min = j;
      }
    }
    var temp = arr_base[i];
    arr_base[i] = arr_base[min];
    arr_base[min] = temp;
  }

  var dragon_flag = 0, same_high_flag = 0, two_same_high_flag = 0, three_meet_flag = 0;

  for (i = 0 ; i < 3; i++){
    if ( (arr_base[i]+3) === arr_base[i+1] && (arr_base[i]+6) === arr_base[i+2]){
      dragon_flag = 1;
    }

    if (arr_base[i] === arr_base[i+1]){
      if (same_high_flag === 1){
        two_same_high_flag = 1;
      } else {
        same_high_flag = 1;
      }
    }

    if ((arr_base[i]+10) !== arr_base[i+1]){
      if ((arr_base[i]+10) === arr_base[i+2] && (arr_base[i]+20) === arr_base[i+3]){
        three_meet_flag = 1;
      }
    } else if ((arr_base[i]+20) !== arr_base[i+2]){
      if ((arr_base[i]+10) === arr_base[i+1] && (arr_base[i]+20) === arr_base[i+3]){
        three_meet_flag = 1;
      }
    } else if ((arr_base[i]+10) === arr_base[i+1] && (arr_base[i]+20) === arr_base[i+2]){
      three_meet_flag = 1;
    }
  }

  //一條龍
  if (dragon_flag === 1){
    count += 3;
    result += "一條龍三番\n";
  }

  //兩般高, 一般高
  if (two_same_high_flag === 1){
    count += 10;
    result += "兩般高十番\n";
  } else if (same_high_flag === 1){
    count += 1;
    result += "一般高一番\n";
  }

  //三相逢
  if (three_meet_flag === 1){
    count += 3;
    result += "三相逢三番\n";
  }

  const arr_pong_base = [-10,-7,-4,-1];
  const arr_open_flag = [0,0,0,0]

  if (pong_switch1.checked){
    arr_pong_base[0] = Number(firstValue.value);
    if (open_switch1.checked){
      arr_open_flag[0] = 1;
    }
  }
  if (pong_switch2.checked){
    arr_pong_base[1] = Number(fourthValue.value);
    if (open_switch2.checked){
      arr_open_flag[1] = 1;
    }
  }
  if (pong_switch3.checked){
    arr_pong_base[2] = Number(seventhValue.value);
    if (open_switch3.checked){
      arr_open_flag[2] = 1;
    }
  }
  if (pong_switch4.checked){
    arr_pong_base[3] = Number(tenthValue.value);
    if (open_switch4.checked){
      arr_open_flag[3] = 1;
    }
  }

  for (i = 0 ; i < 4; i++){
    var min_1 = i;
    for (j = i+1;j<4;j++){
      if (arr_pong_base[min_1] >= arr_pong_base[j]){
        min_1 = j;
      }
    }
    var temp_1 = arr_pong_base[i];
    arr_pong_base[i] = arr_pong_base[min_1];
    arr_pong_base[min_1] = temp_1;

    var temp_2 = arr_open_flag[i];
    arr_open_flag[i] = arr_open_flag[min_1];
    arr_open_flag[min_1] = temp_2;
  }


  var three_same_color_flag = 0;
  for (i = 0 ; i < 2; i++){
    if ((arr_pong_base[i]+10) !== arr_pong_base[i+1]){
      if ((arr_pong_base[i]+10) === arr_pong_base[i+2] && (arr_pong_base[i]+20) === arr_pong_base[i+3]){
        three_same_color_flag = 1;
      }
    } else if ((arr_pong_base[i]+20) !== arr_pong_base[i+2]){
      if ((arr_pong_base[i]+10) === arr_pong_base[i+1] && (arr_pong_base[i]+20) === arr_pong_base[i+3]){
        three_same_color_flag = 1;
      }
    } else if ((arr_pong_base[i]+10) === arr_pong_base[i+1] && (arr_pong_base[i]+20) === arr_pong_base[i+2]){
      three_same_color_flag = 1;
    }
  }

  //三色同刻
  if (three_same_color_flag === 1){
    count += 3;
    result += "三色同刻三番\n";
  }
  var four_continue_flag = 0;
  var three_continue_flag = 0;
  var close_flag = 0;

  if ((arr_pong_base[0]+1) === arr_pong_base [1] && (arr_pong_base[0]+2) === arr_pong_base [2] && (arr_pong_base[0]+3) === arr_pong_base [3]){
    four_continue_flag = 1;
  }
  if (arr_open_flag[0] === 0 && arr_open_flag[1] === 0 && arr_open_flag[2] === 0 && arr_open_flag[3] === 0){
    close_flag = 1;
  }
  if (four_continue_flag === 0){
    for (i = 0 ; i < 2; i++){
      if ((arr_pong_base[i]+1) !== arr_pong_base[i+1]){
        if ((arr_pong_base[i]+1) === arr_pong_base[i+2] && (arr_pong_base[i]+2) === arr_pong_base[i+3]){
          three_continue_flag = 1;
          if (arr_open_flag[i] === arr_open_flag[i+2] && arr_open_flag[i] === arr_open_flag[i+3] && arr_open_flag[i] === 0){
            close_flag = 1;
          }
        }
      } else if ((arr_pong_base[i]+2) !== arr_pong_base[i+2]){
        if ((arr_pong_base[i]+1) === arr_pong_base[i+1] && (arr_pong_base[i]+2) === arr_pong_base[i+3]){
          three_continue_flag = 1;
          if (arr_open_flag[i] === arr_open_flag[i+1] && arr_open_flag[i] === arr_open_flag[i+3] && arr_open_flag[i] === 0){
            close_flag = 1;
          }
        }
      } else if ((arr_pong_base[i]+1) === arr_pong_base[i+1] && (arr_pong_base[i]+2) === arr_pong_base[i+2]){
        three_continue_flag = 1;
        if (arr_open_flag[i] === arr_open_flag[i+1] && arr_open_flag[i] === arr_open_flag[i+2] && arr_open_flag[i] === 0){
          close_flag = 1;
        }
      }
    }
  }

  //四連刻, 四暗刻
  if (close_flag === 1 && four_continue_flag === 1 && fan_number === 0){
      count += 8;
      result += "四暗刻八番\n";
    } else if (four_continue_flag === 1 && fan_number === 0) {
      count += 8;
      result += "四連刻八番\n";
    }

  //三連刻, 三暗刻
  if (close_flag === 1 && three_continue_flag === 1){
    count += 2;
    result += "三暗刻兩番\n";
  } else if (three_continue_flag === 1){
    count += 2;
    result += "三連刻兩番\n";
  }

  const arr_get = [[0,0,0],[0,0,0],[0,0,0],[0,0,0]]
  var four_to_one_flag = 0;
  arr_get[0][0] = Number(firstValue.value);
  arr_get[0][1] = Number(secondValue.value);
  arr_get[0][2] = Number(thirdValue.value);
  arr_get[1][0] = Number(fourthValue.value);
  arr_get[1][1] = Number(fifthValue.value);
  arr_get[1][2] = Number(sixthValue.value);
  arr_get[2][0] = Number(seventhValue.value);
  arr_get[2][1] = Number(eighthValue.value);
  arr_get[2][2] = Number(ninethValue.value);
  arr_get[3][0] = Number(tenthValue.value);
  arr_get[3][1] = Number(eleventhValue.value);
  arr_get[3][2] = Number(twelvethValue.value);

  for (i = 0 ; i < 4; i++){
    for (j = 0 ; j < 2; j++){
      if (arr_get[i][j]+1 === arr_get[i][j+1]){
        for (k = 0 ; k < 4; k++){
          if (arr_get[i][j] === arr_pong_base[k]){
            four_to_one_flag = 1;
          }
        }
      }
    }
  }

  //四歸一
  if (four_to_one_flag === 1){
    count += 1;
    result += "四歸一一番\n";
  }

  //偏嵌獨
  if (diuSwitch.checked){
    count += 1;
    result += "偏嵌獨一番\n";
  }

  alert(result + "共" + count + "番");

}



