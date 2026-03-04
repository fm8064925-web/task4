 /*(async function getApi() {  
    var element = await fetch('https://forkify-api.herokuapp.com/api/search?q=pizza');
    var test = await element.json();
    var data = test.recipes;
    var myText = "";

    for (var i = 0; i < data.length; i++) {
        var box = `
            <div class="col-md-4 test mb-4 text-center">
                <img src="${data[i].image_url}" class="img-fluid" style="height:200px; object-fit:contain;"> 
                <h2>${data[i].title}</h2>
                <h5>${data[i].publisher}</h5>
                
            </div>`;
        myText = myText + box;
    }

      document.querySelector('.test').innerHTML = myText;
})(); 
*/

/*
(function getApi() {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            var element = this.responseText;
            var test = JSON.parse(element);
            var data = test.recipes;
            var myText = "";
            for (var i = 0; i < data.length; i++) {
        var box = `
            <div class="col-md-4 test mb-4 text-center">
                <img src="${data[i].image_url}" class="img-fluid" style="height:200px; object-fit:contain;"> 
                <h2>${data[i].title}</h2>
                <h5>${data[i].publisher}</h5>
                
            </div>`;
        myText = myText + box;
    }
            document.querySelector('.test').innerHTML = myText;
        }
    };
xhttp.open("GET"," https://forkify-api.herokuapp.com/api/search?q=pizza", true);
xhttp.send();
 })();

 */  



(fetch('https://forkify-api.herokuapp.com/api/search?q=pizza')
  .then(function (element) {
    return element.json();
  })
  .then(function (data) {
   var data = data.recipes;
    var myText = "";

    for (var i = 0; i < data.length; i++) {

      var box = `
        <div class="col-md-4 mb-4 text-center">
          <img src="${data[i].image_url}" 
               class="img-fluid"
               style="height:200px; object-fit:contain;">
          <h2>${data[i].title}</h2>
          <h5>${data[i].publisher}</h5>
        </div>
      `;

      myText =myText + box;
    }

    document.querySelector('.test').innerHTML = myText;

  }))();
  
  


