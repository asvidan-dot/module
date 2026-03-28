function createStudent(name, grades) {
  const sum = grades.reduce((acc, curr) => acc + curr, 0);
  

  const average = grades.length > 0 
    ? Number((sum / grades.length).toFixed(2)) 
    : 0;

  return {
    name: name,
    grades: grades,
    average: average,
    isPassed: average >= 60
  };
}


console.log(createStudent("Іван", [80, 65, 90])); 

console.log(createStudent("Марія", [40, 55, 30])); 