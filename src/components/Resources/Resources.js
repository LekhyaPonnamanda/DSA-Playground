import "./Resources.css";

function Resources() {
  const resourcesList = [
    { title: "GeeksforGeeks DSA", link: "https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/" },
    { title: "Striver’s A2Z DSA Playlist", link: "https://www.youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz" },
    { title: "CodingNinjas DSA Resources", link: "https://www.codingninjas.com/studio/guided-paths/data-structures-algorithms" },
    { title: "LeetCode Explore", link: "https://leetcode.com/explore/" },
    { title: "HackerRank DSA", link: "https://www.hackerrank.com/domains/data-structures" },
    { title: "Codeforces Problemset", link: "https://codeforces.com/problemset" },
    { title: "Scaler Academy DSA", link: "https://www.scaler.com/courses/data-structures-and-algorithms/" },
    { title: "InterviewBit DSA", link: "https://www.interviewbit.com/courses/programming/" },
    { title: "Apna College DSA YouTube Playlist", link: "https://www.youtube.com/playlist?list=PLfqMhTWNBTe0b2nM6JHVCnAkhQRGiZMSJ" },
    { title: "TopCoder Practice", link: "https://www.topcoder.com/challenges" }
  ];

  return (
    <div className="resources-container">
      <h2>📚 DSA Resources</h2>
      <p>Here are some top resources to help you practice and learn DSA effectively:</p>
      <ul>
        {resourcesList.map((res, idx) => (
          <li key={idx}>
            <a href={res.link} target="_blank" rel="noopener noreferrer">{res.title}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Resources;
