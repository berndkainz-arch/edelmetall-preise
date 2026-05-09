import { StyleSheet, Text, View, ScrollView, RefreshControl, ActivityIndicator, Pressable } from "react-native";
  import { useState } from "react";
  import { useQuery } from "@tanstack/react-query";
  import { getApiUrl } from "@/lib/query-client";
  import { useSafeAreaInsets } from "react-native-safe-area-context";

  interface PriceData {
    source: string;
    product: string;
    price: string;
    weight: string;
    metal: string;
    lastUpdated: string;
  }

  export default function HomeScreen() {
    const [refreshing, setRefreshing] = useState(false);
    const insets = useSafeAreaInsets();

    const { data: prices, isLoading, error, refetch } = useQuery<PriceData[]>({
      queryKey: ['/api/prices'],
      refetchOnMount: true,
    });

    const onRefresh = async () => {
      setRefreshing(true);
      await refetch();
      setRefreshing(false);
    };

    if (isLoading) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#D4AF37" />
          <Text style={styles.loadingText}>Preise werden geladen...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>❌ Fehler beim Laden der Preise</Text>
          <Text style={styles.errorSubtext}>{error.message}</Text>
          <Pressable style={styles.retryButton} onPress={() => refetch()}>
            <Text style={styles.retryButtonText}>Erneut versuchen</Text>
          </Pressable>
        </View>
      );
    }

    const goldPrices = prices?.filter(p => p.metal === 'gold') || [];
    const silverPrices = prices?.filter(p => p.metal === 'silver') || [];

    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 20 }]}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#D4AF37" />
        }
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>💰 Edelmetall Preise</Text>
          <Text style={styles.headerSubtitle}>Aktuelle Verkaufspreise</Text>
        </View>

        {/* Gold Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>🥇</Text>
            <Text style={styles.sectionTitle}>Gold</Text>
          </View>
          {goldPrices.map((item, index) => (
            <View key={index} style={styles.priceCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.productName}>{item.product}</Text>
                <Text style={styles.weight}>{item.weight}</Text>
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.price}>{item.price}</Text>
                <Text style={styles.source}>{item.source}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Silver Section */}
        {silverPrices.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>🥈</Text>
              <Text style={styles.sectionTitle}>Silber</Text>
            </View>
            {silverPrices.map((item, index) => (
              <View key={index} style={styles.priceCard}>
                <View style={styles.cardHeader}>
                  <Text style={styles.productName}>{item.product}</Text>
                  <Text style={styles.weight}>{item.weight}</Text>
                </View>
                <View style={styles.cardBody}>
                  <Text style={styles.price}>{item.price}</Text>
                  <Text style={styles.source}>{item.source}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>⬇️ Zum Aktualisieren nach unten ziehen</Text>
          {prices && prices.length > 0 && (
            <Text style={styles.lastUpdate}>
              Zuletzt aktualisiert: {new Date().toLocaleTimeString('de-DE')}
            </Text>
          )}
        </View>
      </ScrollView>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#F5F5F0',
    },
    scrollContent: {
      padding: 16,
    },
    centerContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#F5F5F0',
      padding: 20,
    },
    loadingText: {
      marginTop: 16,
      fontSize: 16,
      color: '#666',
      fontFamily: 'Inter_500Medium',
    },
    errorText: {
      fontSize: 18,
      color: '#D32F2F',
      fontFamily: 'Inter_600SemiBold',
      textAlign: 'center',
      marginBottom: 8,
    },
    errorSubtext: {
      fontSize: 14,
      color: '#666',
      textAlign: 'center',
      marginBottom: 20,
    },
    retryButton: {
      backgroundColor: '#D4AF37',
      paddingHorizontal: 24,
      paddingVertical: 12,
      borderRadius: 8,
    },
    retryButtonText: {
      color: '#FFF',
      fontSize: 16,
      fontFamily: 'Inter_600SemiBold',
    },
    header: {
      marginBottom: 24,
      alignItems: 'center',
    },
    headerTitle: {
      fontSize: 28,
      fontFamily: 'Inter_700Bold',
      color: '#2C2C2C',
      marginBottom: 4,
    },
    headerSubtitle: {
      fontSize: 14,
      color: '#666',
      fontFamily: 'Inter_400Regular',
    },
    section: {
      marginBottom: 24,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    sectionIcon: {
      fontSize: 24,
      marginRight: 8,
    },
    sectionTitle: {
      fontSize: 20,
      fontFamily: 'Inter_600SemiBold',
      color: '#2C2C2C',
    },
    priceCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    productName: {
      fontSize: 13,
      fontFamily: 'Inter_500Medium',
      color: '#2C2C2C',
      flex: 1,
      flexWrap: 'wrap',
      marginRight: 8,
    },
    weight: {
      fontSize: 14,
      fontFamily: 'Inter_500Medium',
      color: '#666',
      backgroundColor: '#F0F0F0',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 6,
    },
    cardBody: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    price: {
      fontSize: 24,
      fontFamily: 'Inter_700Bold',
      color: '#D4AF37',
    },
    source: {
      fontSize: 12,
      fontFamily: 'Inter_400Regular',
      color: '#999',
    },
    footer: {
      alignItems: 'center',
      marginTop: 20,
      paddingTop: 20,
      borderTopWidth: 1,
      borderTopColor: '#E0E0E0',
    },
    footerText: {
      fontSize: 14,
      color: '#999',
      fontFamily: 'Inter_400Regular',
      marginBottom: 8,
    },
    lastUpdate: {
      fontSize: 12,
      color: '#BBB',
      fontFamily: 'Inter_400Regular',
    },
  });
  