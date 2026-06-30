var threads = [
    {
        id: 1,
        title: "Test Thread No. 1",
        author: "KeatonGamer",
        date: Date.now(),
        content: "Thread content here",
        comments: [
            {
                author: "KeatonGamer",
                date: Date.now(),
                content: "Hello, world!"
            },
            {
                author: "KeatonGamer",
                date: Date.now(),
                content: "How are you doing today?"
            }
        ]
    },
    {
        id: 2,
        title: "Test Thread No. 2",
        author: "KeatonGamer",
        date: Date.now(),
        content: "Thread content here",
        comments: [
            {
                author: "KeatonGamer",
                date: Date.now(),
                content: "Hello, world!"
            },
            {
                author: "KeatonGamer",
                date: Date.now(),
                content: "How are you doing today?"
            }
        ]
    }
]

var threads;
if (localStorage && localStorage.getItem('threads')) {
    threads = JSON.parse(localStorage.getItem('threads'));
} else {
    threads = defaultThreads;
    localStorage.setItem('threads', JSON.stringify(defaultThreads));
}
