import {useState} from 'react';

const useForm = (callback, initState) => {
  const [inputs, setInputs] = useState(initState);

  const handleSubmit = (event) => {
    event.preventDefault();
    callback(inputs);
  };

  const handleInputChange = (event) => {
    const {name, value} = event.target;
    setInputs((currentInputs) => ({
      ...currentInputs,
      [name]: value,
    }));
  };

  return {
    handleSubmit,
    handleInputChange,
    inputs,
  };
};

export default useForm;
