import { Log } from './logger';

export const validateData = (data) => {
  
  if (typeof data === 'boolean') {
    Log("frontend", "info", "utils", "Data validation successful: Value is boolean.");
    return true;
  } else {
    
    const errorMessage = `Validation Failed: Expected boolean but received ${typeof data} ("${data}")`;
    
    Log("frontend", "error", "utils", errorMessage);
    return false;
  }
};