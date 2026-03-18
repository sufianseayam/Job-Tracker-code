let currentTab="all";
const tabActive=["bg-navy","border-purple","text-white"];
tabInctive=["bg-transparent","bolder-purple","text-slate-700"];

const allContainer=document.getElementById("all-container");
const interviewContainer=document.getElementById("interview-container");
const rejectedContainer=document.getElementById("reject-container");
const emptyState=document.getElementById("empty-state");


// for switching all,interview,rejected
function switchTab(tab){
    currentTab=tab;
const tabs=["all","interview","rejected"];

for(const t of tabs){
    const tabName=document.getElementById("tab-"+t)
    if(t===tab){
        tabName.classList.remove(...tabInctive);
        tabName.classList.add(...tabActive);
    }
    else{
        tabName.classList.remove(...tabActive)
        tabName.classList.add(...tabInctive);
    }
}
const pages=[allContainer,interviewContainer,rejectedContainer];
for(const section of pages){
    section.classList.add("hidden");
}
emptyState.classList.add("hidden")
if(tab==="all"){
    allContainer.classList.remove("hidden");
    if(allContainer.children.length<1){
        emptyState.classList.remove("hidden")
    }
}
else if(tab==="interview"){
    interviewContainer.classList.remove("hidden");
      if(interviewContainer.children.length<1){
        emptyState.classList.remove("hidden")
    }
 
}else{
rejectedContainer.classList.remove("hidden");
  if(rejectedContainer.children.length<1){
        emptyState.classList.remove("hidden")
    }
  
}
updateStat();

}
// stat update
const totalStat=document.getElementById("stat-total");
const interviewStat=document.getElementById("stat-interview");
const rejectedStat=document.getElementById("stat-rejected");
totalStat.innerText=allContainer.children.length;
const availableStat=document.getElementById("available");

switchTab(currentTab);
document.getElementById("jobs-container").addEventListener("click",function(event){
const clickElement=event.target;
 const card=clickElement.closest(".card");
 const parent =card.parentNode;
 const status=card.querySelector(".status")
if(clickElement.classList.contains("interview")){
    // console.log("interview clicked");
     status.innerText="Interviewed"
    interviewContainer.appendChild(card);
    updateStat();
   
    
}
 if(clickElement.classList.contains("rejected")){
    // console.log("rejected clicked");
    status.innerText="Rejected"
      rejectedContainer.appendChild(card);
      updateStat();
}
 if(clickElement.classList.contains("delete")){
    // console.log("delete clicked");
   parent.removeChild(card);
   updateStat();
}


});

function updateStat(){
    // totalStat.innerText=allContainer.children.length;
    // interviewStat.innerText=interviewContainer.children.length;
    // rejectedStat.innerText=rejectedContainer.children.length;
 
    const counts={
        all: allContainer.children.length,
        interview: interviewContainer.children.length,
        rejected: rejectedContainer.children.length,
    };
    totalStat.innerText=counts.all;
    interviewStat.innerText=counts.interview;
    rejectedStat.innerText=counts.rejected;


    availableStat.innerText=counts[currentTab];
    if(counts[currentTab]<1){
        emptyState.classList.remove("hidden");

    }else{
        emptyState.classList.add("hidden");
    }
}
updateStat()