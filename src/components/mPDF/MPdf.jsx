function MPdf({ pdfData }) {
    function _arrayBufferToBase64( buffer ) {
        var binary = '';
        var bytes = new Uint8Array( buffer );
        var len = bytes.byteLength;
        for (var i = 0; i < len; i++) {
            binary += String.fromCharCode( bytes[ i ] );
        }
        return btoa( binary );
    }
    console.log(pdfData);
    // Create a data URI for the image
    // console.log("------------------")
    // console.log(imageData);
    // console.log(typeof(imageData));
    
    //const base64String = _arrayBufferToBase64(pdfData.buffer);
    const base64String = pdfData;
    const dataURI = `data:application/pdf;base64,${base64String}`;

    return (
    <div>
        <h1>PDF Viewer</h1>
        <iframe src={dataURI} width="100%" height="500px" />
    </div>
    );

  }
  
  export default MPdf;
  