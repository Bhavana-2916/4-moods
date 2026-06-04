function generateRoadmap() {

    const goal = document.getElementById("careerGoal").value.toLowerCase();
    const output = document.getElementById("output");

    if (goal.includes("python")) {
        output.innerHTML = `
        <h3>Python Programmer Roadmap</h3>

        <img src="https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600"
             alt="Python Programming"
             width="300">

        <ul>
            <li>Learn Python Basics</li>
            <li>Practice OOP Concepts</li>
            <li>Learn Data Structures</li>
            <li>Build Mini Projects</li>
            <li>Learn Django or Flask</li>
            <li>Create a Portfolio</li>
        </ul>`;
    }

    else if (goal.includes("ai")) {
        output.innerHTML = `
        <h3>AI Engineer Roadmap</h3>

        <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600"
             alt="AI Engineer"
             width="300">

        <ul>
            <li>Learn Python</li>
            <li>Learn Machine Learning</li>
            <li>Learn Deep Learning</li>
            <li>Build AI Projects</li>
        </ul>`;
    }

    else {
        output.innerHTML = `
        <h3>General Career Advice</h3>
        <p>Choose a career path to see details.</p>`;
    }
}