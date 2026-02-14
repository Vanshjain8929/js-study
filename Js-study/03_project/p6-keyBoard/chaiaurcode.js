const main = document.querySelector('#insert')
const div = document.createElement('div')

window.addEventListener('keydown',function(e){
    div.innerHTML =  `
        <table>
        <tr>
            <th>Key</th>
            <th>KeyCode</th>
            <th>Code</th>
        </tr>
        <tr>
            <td>${e.key}</td>
            <td>${e.keyCode}</td>
            <td>${e.code}</td>
        </tr>
        </table>
        `

    main.appendChild(div)
})