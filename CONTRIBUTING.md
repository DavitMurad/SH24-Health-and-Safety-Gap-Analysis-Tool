# Contributing

## NOTICE
Please contact any of our team members before adding or changing any of our codes.

Team members and emails:
- Davit Muradyan 2840850M@student.gla.ac.uk
- Juliet Wallace 2760588W@student.gla.ac.uk
- Neelan Patel 2778722P@student.gla.ac.uk
- Anthony Fung 2713718F@student.gla.ac.uk
- Qingqing Liu 2756053L@student.gla.ac.uk
- Jinzhe Zuo 2785494Z@student.gla.ac.uk

## Get Started
Please create a new branch before you write any code and make sure your code won't cause any crashes before merge it to main, in order to make sure main branch will not be afftected by any issues. Create an issue for what you are doing that clearly and concisely describes the purpose of the code that you are wanting to add or change. We would also ask that you please set up unit testing for what you are implementing if appropriate. Further detail on how to do this is included below.

## Commit Messages
Please follow our commit messages format to keep clear instructions of commit contents.

This is the structure of our commit messages:
```
[Fix|Feature|Refactor] : summary of the change
```

Further description of the change
```
Affects [#issue number]

Closes [#issue number]
```

Example commit message:
```
Fix| added to the .gitignore. Affects| #80. Closes| N/A
```

## Pull Requests
Simply follow pull steps from git.

## Merge branches
Please create 'Merge Request' in GitLab and assign someone else to approved for you, instead of directly pushing to main branch. Your code will be reviewed and only merged if approved. If not approved, there may be the opportunity for you to amend your code and create a further merge request.

## Tests
### NOTICE: When you push it to GitLab, the pipeline will automatically run all the tests for you.

### Frontend
Please use **jest** to create new test and run exsiting tests.

#### Create New Test
Please put all frontend testing files under /sh24-main/hs_gap/src/tests

#### Run Existing Tests
Run the command under /sh24-main/hs_gap:
```
npm test a
```

Or run specific test:
```
npm test [FILE NAME]
```

### Backend
#### Run all backend tests
- Navigating to /sh24-main/spring-app
- Run command:
  ```
  mvn test
  ```

#### Create new backend test
In the test folder, there is a resource folder which has an application.properties file which has the configuration of the test database being used. when writing tests, please make sure any database calls use the test database and not the real database.

## Build
Please follow the steps in [README.md](README.md)