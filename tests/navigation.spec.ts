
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
    const leftMenusItems = page
        .getByRole('navigation', { name: 'Sidepanel' })
        .getByRole('listitem')

    // 5. Obtener los nombres de las opciones
    const menuNames = (await leftMenusItems.allInnerTexts())
        .map(item => item.trim())
        .filter(item => item !== '')

    console.log('Menu options:', menuNames)

    // 6. Recorrer cada opción del menú
    for (const menuText of menuNames) {

        console.log('Current menu item:', menuText)

        // 7. Identificar el enlace
        const menuItem = page
            .getByRole('navigation', { name: 'Sidepanel' })
            .getByRole('link', { name: menuText, exact: true })

        // 8. Detener el recorrido al llegar a Maintenance
        if (menuText === 'Maintenance') {
            console.log('Maintenance requiere autenticación adicional. Se detiene el recorrido.')
            break
        }

        // 9. Hacer clic en cada opción
        await menuItem.click()

    }

})
