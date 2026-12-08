/* Sample reservations for the admin mockup. Dates are relative to "today" so the screens always look current.
   In the real build these come from the reservation form + database. Names/phones are invented samples. */
(function(){
  var T=new Date(); T.setHours(0,0,0,0);
  function at(day,h,m){var x=new Date(T);x.setDate(x.getDate()+day);x.setHours(h,m||0,0,0);return x.getTime();}
  function ago(min){return Date.now()-min*60000;}
  // code, name, phone, branch, zone, people, at, hours, set, note, status, room, createdMinAgo, extra
  var rows=[
    ["DGC-4838","Elvin M.","+994 50 214 37 82","ehmedli","VIP",6,at(0,21,30),3,"Set 8","Matç var, böyük ekranlı otaq olsa yaxşı olar","new",null,6],
    ["DGC-4837","Nigar Ə.","+994 55 731 20 64","xalqlar-dostlugu","Zal",2,at(0,19,0),2,null,"","new",null,18],
    ["DGC-4836","Tural H.","+994 70 418 55 09","ehmedli","VIP",8,at(1,20,0),"3+","Məzə 3","Ad günüdür — tortu özümüz gətirəcəyik","new",null,41],
    ["DGC-4835","Murad T.","+994 51 384 66 20","ehmedli","VIP",6,at(2,21,30),3,"Set 8","","new",null,75],
    ["DGC-4834","Kamran S.","+994 51 602 14 73","ehmedli","VIP",4,at(0,20,30),2,"Set 4","","ok","Spain",95],
    ["DGC-4833","Aysel Q.","+994 50 389 71 26","xalqlar-dostlugu","Zal",3,at(0,16,30),1,null,"","ok","Ümumi zal",160],
    ["DGC-4832","Orxan İ.","+994 55 910 33 47","xalqlar-dostlugu","VIP",7,at(0,22,0),3,"Pivə 6","","ok","Belgium",220],
    ["DGC-4831","Fərid N.","+994 50 677 02 85","ehmedli","VIP",5,at(0,21,0),2,null,"","no",null,250,{reason:"Bu saata boş VIP otaq yoxdur"}],
    ["DGC-4830","Rəşad B.","+994 77 245 90 18","ehmedli","Zal",5,at(0,14,0),2,"Set 2","","came","Ümumi zal",300],
    ["DGC-4829","Ləman K.","+994 70 152 48 93","xalqlar-dostlugu","Zal",2,at(1,15,0),2,"Çay 1","","ok","Ümumi zal",600],
    ["DGC-4828","Cavid R.","+994 55 503 81 72","xalqlar-dostlugu","VIP",4,at(2,19,0),2,null,"Pəncərəli otaq istəyirik","ok","Italy",900],
    ["DGC-4827","Səbinə M.","+994 50 760 29 34","ehmedli","Zal",3,at(-1,17,0),2,"Çay 3","","came","Ümumi zal",1500],
    ["DGC-4826","Emil H.","+994 77 318 04 56","xalqlar-dostlugu","VIP",6,at(-1,21,45),3,"Set 6","","noshow","Spain",1700],
    ["DGC-4825","Ruslan Ə.","+994 70 441 92 07","ehmedli","VIP",8,at(-1,20,0),"3+","Pivə 9","","came","Brazil",1900],
    ["DGC-4824","Gülnar A.","+994 55 287 63 15","bakixanov","Zal",2,at(-1,18,0),2,null,"","came","Ümumi zal",2100]
  ];
  var ADMINS=["Admin 2","Admin 3","Admin 1"];
  window.RESERVATIONS=rows.map(function(r,k){
    var o={code:r[0],name:r[1],phone:r[2],branch:r[3],zone:r[4],people:r[5],at:r[6],hours:r[7],set:r[8],note:r[9],
           status:r[10],room:r[11],created:ago(r[12]),reason:(r[13]||{}).reason||"",adminNote:"",log:[]};
    o.log.push({t:o.created,who:"Sayt",what:"Rezervasiya istəyi göndərildi"});
    var by=ADMINS[k%3], t1=o.created+Math.min(9,r[12]/3)*60000;
    if(o.status!=="new"){
      if(o.status==="no") o.log.push({t:t1,who:by,what:"Rədd edildi — "+o.reason});
      else o.log.push({t:t1,who:by,what:"Təsdiqləndi · otaq: "+o.room});
    }
    if(o.status==="came") o.log.push({t:o.at+10*60000,who:by,what:"Gəldi"});
    if(o.status==="noshow") o.log.push({t:o.at+40*60000,who:by,what:"Gəlmədi"});
    return o;
  });
})();
