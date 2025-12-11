const BASE_URL = "https://redmangoapi.azurewebsites.net/api";

export const MenuItemAPI = {
    
    // list all menu items
    getMenuItems: async () => {
        try {
        const response = await fetch(`${BASE_URL}/MenuItem`);
        const data = await response.json();
        return data.result || [];
        } catch (error) {
        console.error("Error getting menu items:", error);
        return [];
        }
    },

    transformMenuItemData: (menuItem) => {
        if (!menuItem) return null;

        return {
        id: menuItem.id,
        title: menuItem.name,
        description: menuItem.description,
        image: menuItem.image,
        };
    },

}