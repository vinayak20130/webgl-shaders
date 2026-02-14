var vertexShaderText = [
    'precision mediump float;',
    '',
    'attribute vec2 vertPosition;',
    '',
    'void main()',
    '{',
    '   gl_Position = vec4(vertPosition, 0.0, 1.0);',
    '}'
].join('\n');

var fragmentShaderText = [
    'precision mediump float;', // Fixed typo 'prescision' to 'precision'
    '',
    'void main()',
    '{',
    '   gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);', // Fixed typo 'gl._FragColor' to 'gl_FragColor'
    '}'
].join('\n');

var InitDemo = function () {
    console.log('this is working');
    var canvas = document.getElementById('surface');
    var gl = canvas.getContext('webgl');
    if (!gl) {
        console.log('webgl not supported, falling back to experimental');
        gl = canvas.getContext('experimental-webgl');
    }
    if (!gl) {
        alert('webgl not supported');
    }

    gl.clearColor(1.0, 1.0, 1.0, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); // Fixed typo 'fl.DEPTH_BUFFER_BIT' to 'gl.DEPTH_BUFFER_BIT'

    var vertexShader = gl.createShader(gl.VERTEX_SHADER);
    var fragmentShader = gl.createShader(gl.FRAGMENT_SHADER); // Fixed typo 'gl.VERTEX_SHADER' to 'gl.FRAGMENT_SHADER'

    // Now to compile the shaders
    gl.shaderSource(vertexShader, vertexShaderText); // Fixed typo 'vertexShadertext' to 'vertexShaderText'
    gl.shaderSource(fragmentShader, fragmentShaderText);

    gl.compileShader(vertexShader);
    gl.compileShader(fragmentShader);

    var program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.validateProgram(program);

    // Create buffer
    var triangleVertices = [
        // write elemets in counter clock wise direction
        0.0, 0.5,
        0.0, -0.5,
        0.5, -0.5
    ];
    var triangleVertexBufferObject = gl.createBuffer(); // Fixed typo 'gl.createBuffter()' to 'gl.createBuffer()'
    gl.bindBuffer(gl.ARRAY_BUFFER, triangleVertexBufferObject);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(triangleVertices), gl.STATIC_DRAW);

    var positionAttribLocation = gl.getAttribLocation(program, 'vertPosition');
    gl.vertexAttribPointer(
        positionAttribLocation, // attribute Location
        2, // Number of elements per Attribute
        gl.FLOAT, // Fixed typo 'gl.Float' to 'gl.FLOAT'
        gl.FALSE,
        2 * 4, // Size of an individual vertex attribute
        0 // Offset from beginning
    );
    gl.enableVertexAttribArray(positionAttribLocation);

    // Main render loop
    gl.useProgram(program);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
};
