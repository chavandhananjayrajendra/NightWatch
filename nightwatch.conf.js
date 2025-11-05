module.exports = {
src_folders: ["tests"],


webdriver: {
start_process: true,
server_path: require('chromedriver').path,
port: 9515
},


test_settings: {
default: {
  use_xpath: false,
desiredCapabilities: {
browserName: 'chrome',
'goog:chromeOptions': {
// comment the next line if you want to see the browser
// args: ['--headless=new', '--no-sandbox', '--disable-gpu']
}
}
}
}
};