const form = document.querySelector('form')

form.addEventListener('submit',function(e){
  e.preventDefault()

  const height = parseInt(document.querySelector('#height').value)
  const weight = parseInt(document.querySelector('#weight').value)
  const results = document.querySelector('#results')

  if(height === ''|| height<0 || isNaN(height)){
    results.innerHTML = `Please Give a valid height ${height}`
  }else if(weight === ''|| weight<0 || isNaN(weight)){
    results.innerHTML = `Please Give a valid weight ${weight}`
  }else{
    const bmi = (weight/((height*height)/10000)).toFixed(2);
    results.innerHTML = `<span>${bmi}</span>`
    if(bmi < 18.6){
      const text = document.createElement('div')
      text.textContent = "Underweight"
      results.append(text) 
    }else if(bmi>18.6 && bmi<24.9){
      const text = document.createElement('div')
      text.textContent = "Normal Range"
      results.append(text)
    }else{
      const text = document.createElement('div')
      text.textContent = "OverWeight"
      results.append(text)
    }
  }  

})