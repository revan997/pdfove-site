/* PDFove shared helpers — all processing happens locally in the browser. */
(function(){
"use strict";
window.PDFove = {
  fmtBytes: function(n){ if(n<1024) return n+" B"; if(n<1048576) return (n/1024).toFixed(1)+" KB"; return (n/1048576).toFixed(2)+" MB"; },
  download: function(blob, name){
    var a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name;
    document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  },
  baseName: function(name){ return name.replace(/\.[^.]+$/,""); },
  /* Wire a drop zone + hidden file input. onFiles(FileList/array) */
  dropzone: function(zoneId, inputId, onFiles){
    var zone=document.getElementById(zoneId), input=document.getElementById(inputId);
    if(!zone||!input) return;
    zone.addEventListener("click", function(e){ if(e.target!==input) input.click(); });
    input.addEventListener("change", function(){ if(input.files.length) onFiles(Array.from(input.files)); input.value=""; });
    ["dragenter","dragover"].forEach(function(ev){ zone.addEventListener(ev,function(e){e.preventDefault();zone.classList.add("over");}); });
    ["dragleave","drop"].forEach(function(ev){ zone.addEventListener(ev,function(e){e.preventDefault();zone.classList.remove("over");}); });
    zone.addEventListener("drop", function(e){
      var files=Array.from(e.dataTransfer.files||[]);
      if(files.length) onFiles(files);
    });
  },
  /* Render reorderable file list. items: array of File. onChange() after mutation. */
  renderList: function(listId, items, onChange){
    var ul=document.getElementById(listId); ul.innerHTML="";
    items.forEach(function(f,i){
      var li=document.createElement("li");
      li.innerHTML='<span class="nm"></span><span class="sz">'+PDFove.fmtBytes(f.size)+'</span>';
      li.querySelector(".nm").textContent=(i+1)+". "+f.name;
      function btn(label,title,fn){ var b=document.createElement("button"); b.type="button"; b.textContent=label; b.title=title;
        b.addEventListener("click",function(){ fn(); PDFove.renderList(listId,items,onChange); if(onChange)onChange(); }); li.appendChild(b); }
      if(items.length>1){
        btn("↑","Move up",function(){ if(i>0){ items.splice(i-1,0,items.splice(i,1)[0]); } });
        btn("↓","Move down",function(){ if(i<items.length-1){ items.splice(i+1,0,items.splice(i,1)[0]); } });
      }
      btn("✕","Remove",function(){ items.splice(i,1); });
      ul.appendChild(li);
    });
  },
  progress: function(pct){
    var bar=document.getElementById("progress"), fill=document.getElementById("progressFill");
    if(!bar) return;
    bar.style.display="block"; fill.style.width=Math.max(0,Math.min(100,pct))+"%";
  },
  status: function(msg, kind){
    var s=document.getElementById("status"); if(!s) return;
    s.style.display="block"; s.className="status "+(kind||"info"); s.textContent=msg;
  },
  showResult: function(html){
    var r=document.getElementById("result"); if(!r) return;
    r.style.display="block"; r.innerHTML=html;
  },
  busy: function(btnId, isBusy, label){
    var b=document.getElementById(btnId); if(!b) return;
    b.disabled=isBusy; if(label) b.textContent=label;
  },
  pdfjsReady: function(){
    if(window.pdfjsLib){
      pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    }
    return !!window.pdfjsLib;
  },
  /* Extract text per page from a PDF File using pdf.js. Returns array of strings. */
  pdfTextPages: async function(file, onProgress){
    PDFove.pdfjsReady();
    var data=new Uint8Array(await file.arrayBuffer());
    var pdf=await pdfjsLib.getDocument({data:data}).promise;
    var pages=[];
    for(var p=1;p<=pdf.numPages;p++){
      var page=await pdf.getPage(p);
      var tc=await page.getTextContent();
      var lines=[], line="", lastY=null;
      tc.items.forEach(function(it){
        var y=Math.round(it.transform[5]);
        if(lastY!==null && Math.abs(y-lastY)>2){ lines.push(line.trim()); line=""; }
        line+=it.str+(it.hasEOL?"\n":" ");
        lastY=y;
      });
      if(line.trim()) lines.push(line.trim());
      pages.push(lines.join("\n"));
      if(onProgress) onProgress(p/pdf.numPages);
    }
    return pages;
  }
};
document.addEventListener("DOMContentLoaded",function(){
  var burger=document.getElementById("burger"), nav=document.getElementById("mainNav");
  if(burger&&nav) burger.addEventListener("click",function(){ nav.classList.toggle("open"); });
});
})();
