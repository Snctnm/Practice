const editor_bg = document.getElementsByClassName('editor-bg')[0];

var nodes = document.getElementsByClassName('node')

for (var i = 0; i < nodes.length; i++) {
    nodes[i].addEventListener('ondragleave', function(event) {
        console.log(event.target);
    })
} 