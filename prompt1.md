make a scaffolding for website which will be hosted on gihub pages using only html, css and javascript (keep this files modular)

this website is first for mobile user in landscape mode then for desktop user

user need to prompt for rotate the device to landscape mode if they are in portrait mode

following is the layout and design structure of website

page 1:
    Test `Welcome to Optify Industrial Solutions`
    Where `Solutions` is the list of services provided by the company such as `Sales`, `Support`, `Consulting` 
    this list will be vertical carousel and will be placed on the text `Solutions` and will be changing every 3 seconds


page 2:
    This will be After loading complete page 1 and after 5 second elepased, hint user that there is second page below this page, do not display second page at all at first page.
    dsplay 2 x 3 grid which will navigate to respective pages after words. returning to this page after exiting should not possible, this is one way navigation to page 3.

page 3:
    This pages are unique pages from gid selection of page 2
    this page will have 4 slot, each slot will have 4 images. each scroll will slide image from center to right then after all 4 images exit jump to next slot and repeat the process. after all 4 slots are done, it will jump to page 1 again. this process will be infinite loop. user can exit this page by clicking on exit button which will take them to page 1 again. but if they do not click on exit button, it will automatically take them to page 1 after all 4 slots are done.