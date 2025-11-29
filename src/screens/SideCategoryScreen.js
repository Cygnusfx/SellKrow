import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Image,
} from "react-native";
import React from "react";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronRight, MoveLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import ChocoButtons from "../components/ChocoButtons";
import SideButtons from "../components/SideButtons";

export default function SideCategoryScreen({ route }) {
  const { category, OutsideIndex } = route.params;
  const navigation = useNavigation();
  const { width, height } = Dimensions.get("window");
  const [selectedIndexForInside, setSelectedIndexForInside] = React.useState(
    OutsideIndex == 7 ? 0 : OutsideIndex
  );
  const tabData = [
    {
      id: 0,
      title: "Cars",
      subcategory: [
        {
          id: 1,
          main: "Cars",
          title: "Maruti Suzuki",
          icon: "maruti",
          size: "w-10 h-10",
        },
        {
          id: 2,
          main: "Cars",
          title: "Hyundai",
          icon: "hyundai",
          size: "w-16 h-16",
        },
        {
          id: 3,
          main: "Cars",
          title: "Toyota",
          icon: "toyota",
          size: "w-10 h-10",
        },
        {
          id: 4,
          main: "Cars",
          title: "Honda",
          icon: "honda",
          size: "w-16 h-16",
        },
        {
          id: 5,
          main: "Cars",
          title: "Mahindra",
          icon: "mahindra",
          size: "w-12 h-12",
        },
        {
          id: 6,
          main: "Cars",
          title: "TATA",
          icon: "tata",
          size: "w-10 h-10",
        },
        {
          id: 7,
          main: "Cars",
          title: "View All",
          icon: "view_all",
          size: "w-12 h-12",
        },
      ],
      icon: "car",
    },

    {
      id: 1,
      title: "Properties",
      subcategory: [
        {
          id: 1,
          title: "For Sale: House & Apartments",
          icon: "house_sale",
          size: "w-12 h-12",
        },
        {
          id: 2,
          title: "For Rent: House & Apartments",
          icon: "house_rent",
          size: "w-10 h-10",
        },
        { id: 3, title: "Land & Plots", icon: "land_plots", size: "w-12 h-12" },
        {
          id: 4,
          title: "For Sale: Shops & Offices",
          icon: "shops_sale",
          size: "w-10 h-10",
        },
        {
          id: 5,
          title: "For Rent: Shops & Offices",
          icon: "shops_rent",
          size: "w-10 h-10",
        },
        { id: 6, title: "PG & Hostel", icon: "pg_hostel", size: "w-10 h-10" },
        { id: 7, title: "Guest Houses", icon: "guest", size: "w-10 h-10" },
        {
          id: 4,
          main: "Properties",
          title: "View All",
          icon: "view_all",
          size: "w-10 h-10",
        },
      ],
      icon: "property",
    },

    {
      id: 3,
      title: "Mobiles",
      icon: "mobile",
      subcategory: [
        {
          id: 1,
          main: "Mobiles",
          title: "Mobile Phones",
          icon: "phone",
          size: "w-12 h-12",
        },
        {
          id: 2,
          main: "Mobiles",
          title: "Accessories",
          icon: "accessories",
          size: "w-16 h-16",
        },
        {
          id: 3,
          main: "Mobiles",
          title: "Tablets",
          icon: "tablet",
          size: "w-10 h-10",
        },
        {
          id: 4,
          main: "Mobiles",
          title: "View All",
          icon: "view_all",
          size: "w-10 h-10",
        },
      ],
    },

    {
      id: 4,
      title: "Gaming",
      icon: "console1",
      subcategory: [
        {
          id: 1,
          main: "Gaming",
          title: "Consoles",
          icon: "console",
          size: "w-12 h-12",
        },
        {
          id: 2,
          main: "Gaming",
          title: "Controllers",
          icon: "controller",
          size: "w-10 h-10",
        },
        {
          id: 3,
          main: "Gaming",
          title: "Games",
          icon: "gamescd",
          size: "w-10 h-10",
        },
        {
          id: 4,
          main: "Gaming",
          title: "Accessories",
          icon: "accessories",
          size: "w-16 h-16",
        },
        {
          id: 5,
          main: "Gaming",
          title: "View All",
          icon: "view_all",
          size: "w-10 h-10",
        },
      ],
    },

    {
      id: 5,
      title: "Bikes",
      icon: "bike",
      subcategory: [
        {
          id: 1,
          main: "Bikes",
          title: "Motorcycles",
          icon: "motorcycles",
          size: "w-11 h-11",
        },
        {
          id: 2,
          main: "Bikes",
          title: "Scooters",
          icon: "scooters",
          size: "w-12 h-12",
        },
        {
          id: 3,
          main: "Bikes",
          title: "Spare Parts",
          icon: "spareparts",
          size: "w-10 h-10",
        },
        {
          id: 4,
          main: "Bikes",
          title: "Bicycles",
          icon: "bicycles",
          size: "w-11 h-11",
        },
        {
          id: 5,
          main: "Bikes",
          title: "View All",
          icon: "view_all",
          size: "w-10 h-10",
        },
      ],
    },

    {
      id: 6,
      title: "Electronics & Appliances",
      icon: "appliance",
      subcategory: [
        {
          id: 1,
          main: "Electronics & Appliances",
          title: "TVs, Video - Audio",
          icon: "tv",
        },
        {
          id: 2,
          main: "Electronics & Appliances",
          title: "Kitchen & Other Appliances",
          icon: "kitchen",
        },
        {
          id: 3,
          main: "Electronics & Appliances",
          title: "Computers & Laptops",
          icon: "computer",
        },
        {
          id: 4,
          main: "Electronics & Appliances",
          title: "Cameras & Lenses",
          icon: "camera",
        },
        {
          id: 5,
          main: "Electronics & Appliances",
          title: "Fridges & Freezers",
          icon: "fridge",
        },
        {
          id: 6,
          main: "Electronics & Appliances",
          title: "Computer Accessories",
          icon: "computer_accessories",
        },
        {
          id: 7,
          main: "Electronics & Appliances",
          title: "Hard Disks, Printers & Monitors",
          icon: "hard_disks",
        },
        {
          id: 8,
          main: "Electronics & Appliances",
          title: "ACs & Coolers",
          icon: "ac",
        },
        {
          id: 9,
          main: "Electronics & Appliances",
          title: "Washing Machines",
          icon: "washing_machine",
        },
        {
          id: 10,
          main: "Electronics & Appliances",
          title: "View All",
          icon: "view_all",
          size: "w-10 h-10",
        },
      ],
    },

    {
      id: 7,
      title: "Furniture",
      icon: "furniture",
      subcategory: [
        {
          id: 1,
          main: "Furniture",
          title: "Sofa & Dining",
          icon: "sofa",
          size: "w-11 h-11",
        },
        {
          id: 2,
          main: "Furniture",
          title: "Beds & Wardrobes",
          icon: "bed",
          size: "w-11 h-11",
        },
        {
          id: 3,
          main: "Furniture",
          title: "Home Decor & Garden",
          icon: "home_decor",
          size: "w-12 h-12",
        },
        {
          id: 4,
          main: "Furniture",
          title: "Kids Furniture",
          icon: "kids_furniture",
          size: "w-10 h-10",
        },
        {
          id: 5,
          main: "Furniture",
          title: "Other Household Items",
          icon: "other_household",
          size: "w-12 h-12",
        },
        {
          id: 6,
          main: "Furniture",
          title: "View All",
          icon: "view_all",
          size: "w-10 h-10",
        },
      ],
    },

    {
      id: 8,
      title: "Clothings",
      icon: "clothing",
      subcategory: [
        {
          id: 1,
          main: "Clothings",
          title: "Mens",
          icon: "men",
          size: "w-12 h-12",
        },
        {
          id: 2,
          main: "Clothings",
          title: "Women",
          icon: "women",
          size: "w-10 h-10",
        },
        {
          id: 3,
          main: "Clothings",
          title: "Kids",
          icon: "kid",
          size: "w-10 h-10",
        },
        {
          id: 4,
          main: "Clothings",
          title: "View All",
          icon: "view_all",
          size: "w-10 h-10",
        },
      ],
    },
  ];

  const icons = {
    car: require("../../assets/car.png"),
    property: require("../../assets/property.png"),
    mobile: require("../../assets/phone.png"),
    console1: require("../../assets/gaming.png"),
    bike: require("../../assets/bike.png"),
    appliance: require("../../assets/appliances.png"),
    furniture: require("../../assets/sofa.png"),
    clothing: require("../../assets/clothings.png"),
    men: require("../../assets/tshirt.png"),
    women: require("../../assets/women.png"),
    kid: require("../../assets/kids.png"),
    sofa: require("../../assets/sofa.png"),
    bed: require("../../assets/bed.png"),
    home_decor: require("../../assets/home_decor.png"),
    kids_furniture: require("../../assets/kids_furniture.png"),
    other_household: require("../../assets/households.png"),
    tv: require("../../assets/tv.png"),
    kitchen: require("../../assets/kitchen.png"),
    computer: require("../../assets/computer.png"),
    camera: require("../../assets/camera.png"),
    fridge: require("../../assets/appliances.png"),
    computer_accessories: require("../../assets/computer_access.png"),
    hard_disks: require("../../assets/printer.png"),
    ac: require("../../assets/ac.png"),
    washing_machine: require("../../assets/washing_machine.png"),
    motorcycles: require("../../assets/bike.png"),
    scooters: require("../../assets/scooter.png"),
    spareparts: require("../../assets/spare_parts.png"),
    bicycles: require("../../assets/bicycle.png"),
    console: require("../../assets/consoles.png"),
    controller: require("../../assets/controller.png"),
    gamescd: require("../../assets/games.png"),
    accessories: require("../../assets/gaming_access.png"),
    phone: require("../../assets/mobile2.png"),
    accessories: require("../../assets/accessories.png"),
    tablet: require("../../assets/tablet.png"),
    maruti: require("../../assets/maruti.png"),
    honda: require("../../assets/honda.png"),
    hyundai: require("../../assets/hyundai.png"),
    mahindra: require("../../assets/mahindra.png"),
    tata: require("../../assets/tata.png"),
    toyota: require("../../assets/toyota.png"),
    house_sale: require("../../assets/house_apart_sale.png"),
    house_rent: require("../../assets/house_apart_rent.png"),
    land_plots: require("../../assets/land.png"),
    shops_sale: require("../../assets/offices_sale.png"),
    shops_rent: require("../../assets/offices_rent.png"),
    pg_hostel: require("../../assets/pg.png"),
    guest: require("../../assets/guest.png"),
  };
  const handleClick = (value) => {
    setSelectedIndexForInside(value);
  };

  const selectedCategory = tabData[selectedIndexForInside];

  // console.log("Selected Index:", selectedIndexForInside);

  return (
    <SafeAreaView edges={["top", "bottom"]} className="flex-1 bg-background">
      <View className="flex-1 flex-col py-4 gap-4 ">
        <View className="flex flex-row items-center px-4 py-2 gap-3">
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}
            className="overflow-hidden rounded-lg"
          >
            <MoveLeft size={40} color="white" strokeWidth={1.5} />
          </TouchableOpacity>
          <AppText
            style={{ fontFamily: "PoppinsMedium" }}
            className="text-white text-2xl"
          >
            Category
          </AppText>
        </View>
        <View className="flex flex-row">
          <View style={{ height: height, width: width * 0.25 }}>
            <FlatList
              showsVerticalScrollIndicator={false}
              numColumns={1}
              data={tabData} // array of items
              contentContainerStyle={{
                paddingBottom: 400,
                paddingHorizontal: 0,
              }}
              renderItem={({ item, index }) => (
                <SideButtons
                  title={item.title}
                  icon={icons[item.icon]}
                  onPress={handleClick}
                  index={index}
                  selectedIndex={selectedIndexForInside}
                />
              )} // how each item should look
              keyExtractor={(item) => item.id} // unique key for each item
              // contentContainerStyle={{ gap: 14 }}
            />
          </View>
          <View
            style={{ height: height, width: width * 0.75 }}
            className=" bg-card2"
          >
            <FlatList
              showsVerticalScrollIndicator={false}
              numColumns={3}
              contentContainerStyle={{
                gap: 7,
                paddingHorizontal: 26,
                paddingTop: 20,
              }}
              columnWrapperStyle={{
                gap: 14,
              }}
              data={selectedCategory.subcategory} // array of items
              renderItem={({ item }) => (
                // <ChocoButtons title={item.title} icon={icons[item.icon]} />
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate("SearchScreen", {
                      itemData:
                        item.title === "View All"
                          ? selectedCategory.title
                          : item.title === "Accessories"
                            ? `${selectedCategory.title} Accessories`
                            : item.title,
                    });
                  }}
                  className="rounded-lg mt-1"
                >
                  <View className="flex flex-row justify-between items-center py-3">
                    <View className="flex flex-col items-center gap-4">
                      <View
                        style={{ width: 70, height: 70 }}
                        className="rounded-full bg-card items-center justify-center"
                      >
                        {item.title === "View All" ? (
                          <ChevronRight
                            size={40}
                            color="white"
                            strokeWidth={1.5}
                          />
                        ) : (
                          <Image
                            source={icons[item.icon]}
                            className={item.size || "w-12 h-12"}
                            style={{ resizeMode: "contain" }}
                          />
                        )}
                      </View>
                      <AppText
                        style={{ width: 80 }}
                        className="text-white text-center text-xs font-regular"
                      >
                        {item.title}
                      </AppText>
                    </View>
                  </View>
                </TouchableOpacity>
              )} // how each item should look
              keyExtractor={(item) => item.id} // unique key for each item
              // contentContainerStyle={{ gap: 14 }}
              ListHeaderComponent={
                <AppText
                  style={{ fontFamily: "PoppinsMedium" }}
                  className="text-white text-xl"
                >
                  {selectedCategory.title}
                </AppText>
              }
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
