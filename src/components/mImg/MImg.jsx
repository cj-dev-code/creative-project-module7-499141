function MImg({ imageData, imageMIME }) {
    function _arrayBufferToBase64( buffer ) {
        var binary = '';
        var bytes = new Uint8Array( buffer );
        var len = bytes.byteLength;
        for (var i = 0; i < len; i++) {
            binary += String.fromCharCode( bytes[ i ] );
        }
        return btoa( binary );
    }

    // Create a data URI for the image
    // console.log("------------------")
    // console.log(imageData);
    // console.log(typeof(imageData));
    
    const base64String = _arrayBufferToBase64(imageData.buffer);
    const dataURI = `data:${imageMIME};base64,${base64String}`;

    
    return (
      <div>
        <img src={dataURI} alt="" style={{ width: '100%', height: '100%' }}/>
      </div>
    );
  }
  
  export default MImg;
  