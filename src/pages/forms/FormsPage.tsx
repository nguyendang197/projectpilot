import { useEffect, useState } from "react";
import { Person } from "./models/Person";

const FormsPage = () => {
  const [person, setPerson] = useState<Person>();

  const [nameTouched, setNameTouched] = useState<boolean>(false);
  const [birthyearTouched, setBirthyearTouched] = useState<boolean>(false);
  const [nameError, setNameError] = useState<boolean>(false);
  const [birthyearError, setBirthyearError] = useState<boolean>(false);

  const validateForms = () => {
    if(nameTouched && !person?.name) {
      setNameError(true);
    }

    if (birthyearTouched && !person?.birthYear) {
      setBirthyearError(true);
    }
  }

  const handleNameChange = ($event: any) => {
    const newPerson: Person = {
      ...person,
      name: $event.target.value,
    };

    setPerson(newPerson);
  };

  const handleBirthyearChange = ($event: any) => {
    const newPerson: Person = {
      ...person,
      birthYear: Number($event.target.value),
    };

    setPerson(newPerson);
  };

  const handleSubmission = ($event: any) => {

  }

  useEffect(() => {
    validateForms();
  }, [person]);

  return (
    <>
      <h1>Forms</h1>
      <div className="form-layout">
        <div className="form-row">
          <label>Name: </label>
          <input type="text" onBlur={() => setNameTouched(true)} onChange={handleNameChange} />
        </div>
        <div className="form-error">{nameError && "Please enter a valid name"}</div>
        <div className="form-row">
          <label>Birthyear: </label>
          <input type="number" onBlur={() => setBirthyearTouched(true)} onChange={handleBirthyearChange} />
        </div>
        <div className="form-error">{nameError && "Please enter a valid birthyear"}</div>
        <div className="form-row">
          <button onClick={handleSubmission}>Submit</button>
        </div>
      </div>
    </>
  );
};

export default FormsPage;
