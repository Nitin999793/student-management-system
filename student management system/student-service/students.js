const students = [
    { id: 1, name: "Rahul" },
    { id: 2, name: "Aman" }
];

exports.getStudents = (req, res) => {
    res.json(students);
};