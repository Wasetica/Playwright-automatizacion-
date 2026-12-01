
import { test, expect } from '@playwright/test'

test('Get all the usernames registered', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/')

    await page.getByRole('textbox', { name: 'Username' }).fill('Admin')
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123')
    await page.getByRole('button', { name: 'Login' }).click()

    await expect(page.getByRole('link', { name: 'Admin' })).toBeVisible()

    await page.getByRole('link', { name: 'Admin' }).click()

    await page.getByRole('navigation', { name: 'Topbar Menu' }).getByText('User Management').click()
    await page.getByRole('menuitem', { name: 'Users' }).click()

    const rows = page.getByRole('table').getByRole('row')

    await expect(rows.nth(1)).toBeVisible()

    const usernames: string[] = []
    const employees: string[] = []

    const rowCount = await rows.count()

    for (let i = 1; i < rowCount; i++) {

        const usernameCell = rows.nth(i).getByRole('cell').nth(1)
        const employeeCell = rows.nth(i).getByRole('cell').nth(3)

        const username = await usernameCell.textContent()
        const employee = await employeeCell.textContent()

        if (username) {
            usernames.push(username.trim())
        }

    }

    console.log(usernames)
    console.log('Employees:', employees)

})
