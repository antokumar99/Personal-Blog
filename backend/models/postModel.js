const db = require("../config/db")

exports.createPost = (title, content, author_id, callback) => {
  const sql = "INSERT INTO posts(title,content,author_id) VALUES(?,?,?)"
  db.run(sql, [title, content, author_id], callback)
}

exports.getAllPosts = (callback) => {
  const sql = "SELECT * FROM posts"
  db.all(sql, [], callback)
}

exports.getPostById = (id, callback) => {
  const sql = "SELECT * FROM posts WHERE id=?"
  db.get(sql, [id], callback)
}