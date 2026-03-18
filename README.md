
# Main Requirements

## Design Part

## Dashboard
- Website name and Create a dashboard like figma 
- The section should be responsive for mobile devices. It is totally up to you. 

## Available Jobs Section
- A title on the left side, jobs count on the right side 
- 3 different tab  below the section title 
- Minimum 8 cards with:
	- companyName
	- position
	- location
	- type
	- salary
	- description
	- 2 buttons: Interview, Rejected
- By default all the jobs data will show on All tab, and the Interview, Rejected tab will show “No jobs Available” message with a subtitle below and an icon/image on the above

- The section should be responsive for mobile devices. It is totally up to you.

--- 

## Functionalities Part
- Clicking on Interview button on the card 
    - will add the data on Interview tab 
    - add the status as Interview.
    - Will increase the the count of interview in Dashboard 

- Clicking on Rejected button on the card 
    - will add the data on Rejected tab 
    - add the status as Rejected.
    - Will increase the the count of Rejected in Dashboard

- Enable toggle between Interview and rejected button(you can select Rejected button after clicking on Interview, and Interview button after clicking on Rejected button). It will change the tab and dashboard count also. It will show tab wise jobs count on the right.

---

# Challenges Requirements
- Clicking on the delete button will remove that card from the UI, and the count will be deducted from the dashboard card and the main section.
- No lorem ipsum text on your website. At least 8 meaningful commits in your project.  

- Create a readme file and answer this question on your own. Don’t copy-paste from Google or any AI chatbot. 


## Answers to Questions

### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
1. getElementById()

Selects one element by its ID

ID must be unique

Returns: single element

getElementsByClassName()

Selects elements by class name

Returns: HTMLCollection (live collection)




### 2. How do you create and insert a new element into the DOM?
//create
const div = document.createElement("div");
//insert
div.innerText = "Hello World";
// OR
div.innerHTML = "<p>Hello World</p>";

### 3. What is Event Bubbling? And how does it work?
Event Bubbling is when an event starts from the target element and then propagates (bubbles up) to its parent elements, all the way up to the document.

 How it works (simple idea)

When you click a child element:

 First → event runs on the child
 Then → moves to parent
 Then → parent’s parent …
 Continues up to document

### 4. What is Event Delegation in JavaScript? Why is it useful?
Event Delegation is a technique where you add one event listener to a parent element instead of adding listeners to many child elements.

It works because of event bubbling (events go from child → parent).

### 5. What is the difference between preventDefault() and stopPropagation() methods?
event.preventDefault()

Stops the browser’s default behavior

 Example:
<a href="https://google.com" id="link">Go</a>
document.getElementById("link").addEventListener("click", function(e) {
  e.preventDefault();
  console.log("Link click stopped");
});
Result:

 Link will NOT open

Your JS still runs

 event.stopPropagation()

Stops event bubbling (child → parent)

Example:
document.getElementById("child").addEventListener("click", function(e) {
  e.stopPropagation();
  console.log("Child only");
});
Result:

Only child event runs
 Parent event will NOT run
---


**Technology Stack:**
- HTML
- CSS (Vanilla/Tailwind/DaisyUI)
- JavaScript (Vanilla)


--- 

## What to submit: 

1. GitHub Repository Link: 
2. Live Site Link: 
