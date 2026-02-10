const fs = require('fs')
const path = require('path')

const logFile = path.join(__dirname, 'log.txt')

function logMessage(message) {
  const time = new Date().toISOString()
  const log = `[${time}] ${message}\n}`

  fs.appendFile(logFile, log, (err) => {
    if (err) {
      console.log('Error i writing log:', err)
    }
  })
}

module.exports = {
  logMessage,
}
