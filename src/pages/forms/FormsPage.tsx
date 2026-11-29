import { useEffect, useState } from "react";
import { Person } from "./models/Person";

const FormsPage = () => {
  const [person, setPerson] = useState<Person>();

  const [nameTouched, setNameTouched] = useState<boolean>(false);
  const [birthyearTouched, setBirthyearTouched] = useState<boolean>(false);
  const [nameError, setNameError] = useState<boolean>(false);
  const [birthyearError, setBirthyearError] = useState<boolean>(false);

  const validateForms = () => {
    if (nameTouched && !person?.name) {
      setNameError(true);
    }

    if (birthyearTouched && !person?.birthYear) {
      setBirthyearError(true);
    }
  };

  const handleNameBlur = ($event: any) => {
    setNameTouched(true);

    if (!$event.target.value) {
      setNameError(true);
    }
  };

  const handleNameChange = ($event: any) => {
    if ($event.target.value) {
      setNameError(false);

      const newPerson: Person = {
        ...person,
        name: $event.target.value,
      };
      setPerson(newPerson);
    } else {
      setNameError(true);
    }
  };

  const handleBirthyearBlur = ($event: any) => {
    setBirthyearTouched(true);

    if (!$event.target.value) {
      setBirthyearError(true);
    }
  };

  const handleBirthyearChange = ($event: any) => {
    if ($event.target.value) {
      setBirthyearError(false);

      const newPerson: Person = {
        ...person,
        birthYear: Number($event.target.value),
      };
      setPerson(newPerson);
    } else {
      setBirthyearError(true);
    }
  };

  const handleSubmission = ($event: any) => {};

  useEffect(() => {
    validateForms();
  }, [person]);

  return (
    <>
      <h1>Forms</h1>
      <div className="form-layout">
        <div className="form-row">
          <label>Name: </label>
          <input
            type="text"
            onBlur={handleNameBlur}
            onChange={handleNameChange}
          />
        </div>
        <div className="form-error">
          {nameError && "Please enter a valid name"}
        </div>
        <div className="form-row">
          <label>Birthyear: </label>
          <input
            type="number"
            onBlur={handleBirthyearBlur}
            onChange={handleBirthyearChange}
          />
        </div>
        <div className="form-error">
          {birthyearError && "Please enter a valid birthyear"}
        </div>
        <div className="form-row">
          <button onClick={handleSubmission}>Submit</button>
        </div>
      </div>
    </>
  );
};

export default FormsPage;
