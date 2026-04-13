import { useState } from 'react';

function Lichtschalter() {
  const [istAn, setIstAn] = useState(false);

  const styles = {
    textAlign: 'center',
    padding: '40px',
    backgroundColor: istAn ? 'white' : 'black',
    minHeight: '200px',
  };

  return (
    <div style={styles}>
      <p>{istAn ? 'Das Licht ist an' : 'Das Licht ist aus'}</p>
      <button onClick={() => setIstAn(!istAn)}>
        {istAn ? 'Licht ausschalten' : 'Licht einschalten'}
      </button>
    </div>
  );
}

export default Lichtschalter;