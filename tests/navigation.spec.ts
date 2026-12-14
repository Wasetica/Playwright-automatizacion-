
import { test, expect } from '@playwright/test'

test('Check left menu options', async ({ page }) => {

    // 1. Ingresar a OrangeHRM
    await page.goto('https://opensource-demo.orangehrmlive.com/')

    // 2. Iniciar sesión
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin')
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123')
    await page.getByRole('button', { name: 'Login' }).click()

    // 3. Verificar que el inicio de sesión fue exitoso
    await expect(page.getByRole('link', { name: 'Admin' })).toBeVisible()

    // 4. Identificar las opciones del menú lateral
    const leftMenusItems = page.getByRole('navigation', { name: 'Sidepanel' }).getByRole('listitem')

    // 5. Contar las opciones del menú
    const currentMenuCount = await leftMenusItems.count()

    console.log('Current menu count:', currentMenuCount)

    // 6. Crear un arreglo para almacenar los nombres
    const currentMenuItems: string[] = []

    // 7. Recorrer los elementos del menú
    for (let i = 0; i < currentMenuCount; i++) {

        const menuText = await leftMenusItems.nth(i).innerText()

        currentMenuItems.push(menuText.trim())
    }

    // 8. Mostrar las opciones encontradas
    console.log('Current menu items:', currentMenuItems)

    // 9. Validar que la primera opción sea Admin
    expect(currentMenuItems[0]).toBe('Admin')

    //
    expect(currentMenuItems.length).toBe(12)

    // 10. Definir las opciones esperadas
    const expectedMenuItems = [
        'Admin',
        'PIM',
        'Leave',
        'Time',
        'Recruitment',
        'My Info',
        'Performance',
        'Dashboard',
        'Directory',
        'Maintenance',
        'Claim',
        'Buzz'
    ]

    // 11. Comparar los resultados
    expect(currentMenuItems).toEqual(expectedMenuItems)

})





test('Navigate through the left panel', async ({ page }) => {

    // 1. Ingresar a OrangeHRM
    await page.goto('https://opensource-demo.orangehrmlive.com/')

    // 2. Iniciar sesión
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin')
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123')
    await page.getByRole('button', { name: 'Login' }).click()

    // 3. Verificar inicio de sesión
    await expect(page.getByRole('link', { name: 'Admin' })).toBeVisible()

    // 4. Identificar las opciones del menú lateral
    const sidePanel = page.getByRole('navigation', { name: 'Sidepanel' })
    const leftMenusItems = sidePanel.getByRole('listitem')

    // 5. Obtener los nombres de las opciones
    const menuNames = (await leftMenusItems.allInnerTexts())
        .map(item => item.trim())
        .filter(item => item !== '')

    console.log('Menu options:', menuNames)

    // 6. Recorrer todas las opciones
    for (const menuText of menuNames) {

        console.log('Clicking menu item:', menuText)

        const menuItem = sidePanel.getByRole('link', {
            name: menuText,
            exact: true
        })

        // 7. Hacer clic en la opción seleccionada
        await menuItem.click()

        // 8. Si es Maintenance, regresar a la página anterior
        if (menuText === 'Maintenance') {

            console.log('Returning to previous page...')

            await page.goBack({
                waitUntil: 'domcontentloaded'
            })

            // 9. Comprobar que regresamos al menú lateral
            await expect(sidePanel).toBeVisible()

        }

    }

})





// ==========================================
// 1. JOB
// ==========================================
test('Check all the Job links', async ({ page }) => {
    const expectedPages = [
        { menu: 'Job Titles',        url: '/web/index.php/admin/viewJobTitleList' },
        { menu: 'Pay Grades',        url: '/web/index.php/admin/viewPayGrades' },
        { menu: 'Employment Status', url: '/web/index.php/admin/employmentStatus' },
        { menu: 'Job Categories',    url: '/web/index.php/admin/jobCategory' },
        { menu: 'Work Shifts',       url: '/web/index.php/admin/workShift' },
    ];

    // Login
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('link', { name: 'Admin' })).toBeVisible();

    // Ir al módulo Admin
    await page.getByRole('link', { name: 'Admin' }).click();

    for (const expectedPage of expectedPages) {
        // Abrir el menú Job cada vez
        await page.getByRole('navigation', { name: 'Topbar menu' })
            .getByText('Job', { exact: true })
            .click();

        const menuOption = page.getByRole('menuitem', { name: expectedPage.menu });

        await expect(menuOption).toBeVisible();
        await menuOption.click();

        await expect(page).toHaveURL(new RegExp(expectedPage.url + '$'));
    }
});

// ==========================================
// 2. ORGANIZATION
// ==========================================
test('Check all the Organization links', async ({ page }) => {
    const expectedPages = [
        { menu: 'General Information', url: '/web/index.php/admin/viewOrganizationGeneralInformation' },
        { menu: 'Locations',           url: '/web/index.php/admin/viewLocations' },
        { menu: 'Structure',           url: '/web/index.php/admin/viewCompanyStructure' },
    ];

    // Login
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('link', { name: 'Admin' })).toBeVisible();

    // Ir al módulo Admin
    await page.getByRole('link', { name: 'Admin' }).click();

    for (const expectedPage of expectedPages) {
        // Abrir el menú Organization cada vez
        await page.getByRole('navigation', { name: 'Topbar menu' })
            .getByText('Organization', { exact: true })
            .click();

        const menuOption = page.getByRole('menuitem', { name: expectedPage.menu });

        await expect(menuOption).toBeVisible();
        await menuOption.click();

        await expect(page).toHaveURL(new RegExp(expectedPage.url + '$'));
    }
});

// ==========================================
// 3. QUALIFICATIONS
// ==========================================
test('Check all the qualification links', async ({ page }) => {
    const expectedPages = [
        { menu: 'Skills',     url: '/web/index.php/admin/viewSkills' },
        { menu: 'Education',  url: '/web/index.php/admin/viewEducation' },
        { menu: 'Licenses',   url: '/web/index.php/admin/viewLicenses' },
        { menu: 'Languages',  url: '/web/index.php/admin/viewLanguages' },
    ];

    // Login
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('link', { name: 'Admin' })).toBeVisible();

    // Ir al módulo Admin
    await page.getByRole('link', { name: 'Admin' }).click();

    for (const expectedPage of expectedPages) {
        // Abrir el menú Qualifications cada vez
        await page.getByRole('navigation', { name: 'Topbar menu' })
            .getByText('Qualifications', { exact: true })
            .click();

        const menuOption = page.getByRole('menuitem', { name: expectedPage.menu });

        await expect(menuOption).toBeVisible();
        await menuOption.click();

        await expect(page).toHaveURL(new RegExp(expectedPage.url + '$'));
    }
});

// ==========================================
// 4. CONFIGURATION
// ==========================================
test('Check all the Configuration links', async ({ page }) => {
    const expectedPages = [
        { menu: 'Email Configuration',  url: '/web/index.php/admin/listMailConfiguration' },
        { menu: 'Email Subscriptions',  url: '/web/index.php/admin/viewEmailSubscriptions' },
    ];

    // Login
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('link', { name: 'Admin' })).toBeVisible();

    // Ir al módulo Admin
    await page.getByRole('link', { name: 'Admin' }).click();

    for (const expectedPage of expectedPages) {
        // Abrir el menú Configuration cada vez
        await page.getByRole('navigation', { name: 'Topbar menu' })
            .getByText('Configuration', { exact: true })
            .click();

        const menuOption = page.getByRole('menuitem', { name: expectedPage.menu });

        await expect(menuOption).toBeVisible();
        await menuOption.click();

        await expect(page).toHaveURL(new RegExp(expectedPage.url + '$'));
    }
});