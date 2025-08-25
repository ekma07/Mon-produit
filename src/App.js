import React from 'react';
import { Card, Container, Button } from 'react-bootstrap';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';

const userFirstName = "Aymerick";

function App() {
  const cardStyle = { width: '24rem', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' };

  return (
    <Container className="my-5 d-flex justify-content-center">
      <Card className="bg-light rounded-4" style={cardStyle}>
        <Card.Body className="text-center">
          <Image />
          <Name />
          <Price />
          <Description />
          <Button variant="primary" className="mt-3" type="button" aria-label="Acheter ce produit">
            Acheter
          </Button>
        </Card.Body>
      </Card>

      <div className="mt-4 text-center w-100">
        {userFirstName ? (
          <div>
            <h4>Bonjour, {userFirstName} !</h4>
            <img
              src="https://media.giphy.com/media/hvRJCLFzcasrR4ia7z/giphy.gif"
              alt="Gif de salutation"
              style={{ width: '100px', marginTop: '10px' }}
              loading="lazy"
            />
          </div>
        ) : (
          <h4>Bonjour, là !</h4>
        )}
      </div>
    </Container>
  );
}

export default App;
