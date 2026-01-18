console.log("Starting Advanced Quiz Automation Tests...");

const { Builder, By, until } = require('selenium-webdriver');

async function runQuizTest() {

    let driver = await new Builder().forBrowser('chrome').build();

    try {

        const WAIT_TIME = 10000;

        // TEST CASE 1 – OPEN QUIZ PAGE
        console.log("\nTEST 1: Opening Quiz Application...");

        await driver.get('file://' + __dirname + '/Quiz.html');

        await driver.sleep(2000);

        console.log("Page Title:", await driver.getTitle());
        console.log("Current URL:", await driver.getCurrentUrl());

        // TEST CASE 2 – VERIFY START BUTTON
        console.log("\nTEST 2: Verifying Start Button...");

        let startBtn = await driver.wait(
            until.elementLocated(By.id('start-btn')),
            WAIT_TIME
        );

        console.log("Start button found ✔");

        await startBtn.click();

        // TEST CASE 3 – QUIZ START VALIDATION
        console.log("\nTEST 3: Checking Quiz Start...");

        await driver.wait(
            until.elementLocated(By.id('question-text')),
            WAIT_TIME
        );

        console.log("Quiz started successfully ✔");

        // TEST CASE 4 – QUESTION NAVIGATION (ALL QUESTIONS)
        console.log("\nTEST 4: Answering All Questions...");

        let totalQuestions = 8;   // according to your HTML data

        for (let i = 0; i < totalQuestions; i++) {

            await driver.sleep(2000);

            let progress = await driver.findElement(By.id('progress')).getText();
            let question = await driver.findElement(By.id('question-text')).getText();

            console.log(`\nProcessing ${progress}`);
            console.log(`Question: ${question}`);

            let options = await driver.findElements(By.className('option-btn'));

            console.log(`Found ${options.length} options`);

            // Click option safely
            if (options.length > 0) {
                let optionIndex = i % options.length;
                await options[optionIndex].click();
                console.log(`Selected option ${optionIndex + 1}`);
            }

            // Wait for next button to appear
            let nextBtn = await driver.wait(
                until.elementLocated(By.id('next-btn')),
                WAIT_TIME
            );

            await driver.wait(until.elementIsVisible(nextBtn), WAIT_TIME);

            await driver.sleep(1000);

            await nextBtn.click();
        }

        // TEST CASE 5 – RESULT PAGE VALIDATION
        console.log("\nTEST 5: Validating Result Page...");

        await driver.wait(
            until.elementLocated(By.id('result-page')),
            WAIT_TIME
        );

        let finalScore = await driver.findElement(By.id('score-summary')).getText();

        console.log("Final Results Summary:", finalScore);

        let correct = await driver.findElement(By.id('correct-count')).getText();
        let incorrect = await driver.findElement(By.id('incorrect-count')).getText();

        console.log("Correct Answers:", correct);
        console.log("Incorrect Answers:", incorrect);

        // TEST CASE 6 – RESTART QUIZ
        console.log("\nTEST 6: Restart Quiz Functionality...");

        let restartBtn = await driver.findElement(By.xpath("//button[contains(text(),'Try Again')]"));

        await driver.sleep(2000);

        await restartBtn.click();

        console.log("Restart button clicked ✔");

        await driver.sleep(3000);

        console.log("\nALL TEST CASES COMPLETED SUCCESSFULLY ✔✔✔");

    } catch (error) {

        console.error("\n❌ TEST FAILED ❌");
        console.error(error);

    } finally {

        console.log("\nClosing browser in 5 seconds...");

        setTimeout(async () => {
            await driver.quit();
        }, 5000);
    }
}

runQuizTest();
