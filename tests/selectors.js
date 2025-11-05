module.exports = { 
  "Hello world ": async function(browser){
    browser.url("https://tutorials.actionqa.com/yt/nw/locator-01.html")
        browser.pause(1*1000  )
       
       
       
        const xPathSelectors = "//input[@id='text-input']"

        // browser.setValue(cssSelectors,"This is dhananjay");
        // browser.useXpath()
        browser.setValue(xPathSelectors,"Dhananjay Rajendra Chavan")
        browser.pause(2*1000);


        browser.end()









  
  },
  
  "The Next test is ": function(browser){
    browser.url("https://tutorials.actionqa.com/yt/nw/locator-01.html")
        browser.pause(1*1000  )
       
       
       
        const cssSelectors = "#text-input"

        // browser.setValue(cssSelectors,"This is dhananjay");

browser.useCss()
        browser.clearValue(cssSelectors)
        browser.setValue(cssSelectors,"Roshan Mahadev Sherekar")
        browser.pause(2*1000)

        browser.end()

  }
}