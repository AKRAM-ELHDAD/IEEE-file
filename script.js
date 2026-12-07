const form = document.querySelector(".form-grid");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Your form has been submitted!");
  });
  let today = new Date();
  let formattedDate = today.toLocaleString('en-za',{
    year: 'numeric',
    month: '2-digit',
    day: "2-digit",
  }) .replaceAll('/','-');
  document.getElementById("date").min= formattedDate;

  class Counter {
    constructor (config){
        this.selector = config.selector;
        this.element=null;
        this.count=0;
        this.step = config.step;
        this.intervalMS=config.intervalMS;
        this.countend= config.countend;
        this.init();
    }
    getElement (){
        this.element= document.querySelector(this.selector);
    }
    startcounter (){
        this.element.textContent = this.count;

        if(this.count < this.countend){
            setTimeout(()=>{
                this.count = Math.min(this.count + this.step, this.countend);
                this.startcounter();
            },this.intervalMS)
        }
    }
    init(){
        console.log('init');
        this.getElement();
        this.startcounter();
    }
  }
  const redelement = {
    selector: '.redcard',
    countend:10,
    step:1,
    intervalMS:100,
  }
   const pelement = {
    selector: '.pcard',
    countend:100,
    step:10,
    intervalMS:150,
  }
   const telement = {
    selector: '.tcard',
    countend:1000,
    step:100,
    intervalMS:200,
  }
   const oelement = {
    selector: '.ocard',
    countend:5000,
    step:150,
    intervalMS:150,
  }
  const redcounter = new Counter(redelement);
  const pcounter = new Counter(pelement);
  const tcounter = new Counter(telement);
  const ocounter = new Counter(oelement);